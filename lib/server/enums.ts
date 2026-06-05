export enum UserRoles {
  SUPER_ADMIN = 'super_admin',
  AUTHED_USER = 'authed_user',
  ANONYMOUS = 'anonymous',
}

export enum SocialProvider {
  Google = 'google',
  Facebook = 'facebook',
}

export enum Providers {
  Email = 'email',
  Phone = 'phone',
  Google = SocialProvider.Google,
  Facebook = SocialProvider.Facebook,
}
