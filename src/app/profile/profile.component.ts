import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NgOptimizedImage, isPlatformBrowser } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { ProfileService } from './service/profile.service';
import { DockService } from './service/dock.service';
import { NavigationService } from './service/navigation.service';
import { LayoutService } from './service/layout.service';
import { SkillService } from './service/skill.service';
import { fadeInAnimation, slideInAnimation } from './service/animation.service';
import { Profile, SkillDetails } from './data/profile.interface';
import { MenuItem } from 'primeng/api';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { FieldsetModule } from 'primeng/fieldset';
import { AvatarModule } from 'primeng/avatar';
import { PanelModule } from 'primeng/panel';
import { ChipModule } from 'primeng/chip';
import { Dock, DockModule, DockPassThrough } from 'primeng/dock';
import { ButtonModule } from 'primeng/button';
import { TimelineModule } from 'primeng/timeline';

@Component({
  selector: 'app-profile',
  imports: [
    NgOptimizedImage,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    FontAwesomeModule,
    FieldsetModule,
    AvatarModule,
    PanelModule,
    ChipModule,
    DockModule,
    TimelineModule,
    ButtonModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  animations: [fadeInAnimation, slideInAnimation]
})
export class ProfileComponent implements OnInit {
  profile!: Profile;
  faLinkedin = faLinkedin;
  faGithub = faGithub;
  items: MenuItem[] = [];
  readonly dockPassThrough: DockPassThrough = {
    item: options => {
      // PrimeNG tracks the hovered index, but no longer styles its neighbors.
      const { instance, context } = options as typeof options & { instance: Dock; context: { index: number } };
      const currentIndex = instance.currentIndex();
      const distance = Math.abs(currentIndex - context.index);
      return { 'data-dock-distance': currentIndex >= 0 && distance <= 2 ? distance : null };
    }
  };
  skillIcons: { [key: string]: string } = {};
  skillColumns: any[][] = [];

  constructor(
    private profileService: ProfileService,
    private dockService: DockService,
    private navigationService: NavigationService,
    private layoutService: LayoutService,
    private skillService: SkillService,
    private titleService: Title,
    private metaService: Meta,
    @Inject(PLATFORM_ID) private platformId: object
  ) { }

  get dockPosition() {
    return this.layoutService.dockPosition;
  }

  ngOnInit() {
    this.profile = this.profileService.getProfile(this.getSubDomain());
    this.items = this.dockService.getDockItems(this.profile);
    this.skillIcons = this.skillService.getSkillIcons();
    this.skillColumns = this.skillService.getSkillColumns(this.profile.skills);
    this.titleService.setTitle(`${this.profile.name} – ${this.profile.role}`);
    this.metaService.updateTag({ name: 'description', content: this.profile.about });
  }

  getSubDomain(): string {
    if (isPlatformBrowser(this.platformId)) {
      const params = new URLSearchParams(window.location.search);
      const queryProfile = params.get('profile');
      if (queryProfile) {
        return queryProfile;
      }
      return window.location.hostname.split('.')[0];
    }
    return '';
  }

  jumpToSection(section: string | null) {
    this.navigationService.jumpToSection(section);
  }

  scrollToFragment(fragment: string) {
    this.navigationService.scrollToFragment(fragment);
  }

  getSkillImage(skill: string | SkillDetails): string {
    const skillName = typeof skill === 'string' ? skill : skill.name;
    return this.skillService.getSkillImage(skillName);
  }

  isString(value: unknown): value is string {
    return typeof value === 'string';
  }

  asString(val: string | SkillDetails): string {
    return typeof val === 'string' ? val : val.name;
  }

  asSkillDetails(val: string | SkillDetails): SkillDetails {
    return val as SkillDetails;
  }
}
