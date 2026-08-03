import { Component, input } from '@angular/core';
import { UserProfileData } from '../../models/user-profile.model';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.scss',
})
export class UserProfile {
  public profile=input.required<UserProfileData>()


}
