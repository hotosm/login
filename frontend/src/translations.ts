/**
 * Translations for the login frontend
 *
 * To add a new language, add a new key to the translations object
 */

export interface Translations {
  // LoginPage
  welcomeTo: string;
  didYouHaveAccount: string;
  ifPreviouslyUsed: string;
  recoverData: string;
  yesRecoverAccount: string;
  continue: string;
  connectOsmAccount: string;
  connectSameOsm: string;
  goBack: string;
  cancelOnboarding: string;
  settingUpAccount: string;
  // Onboarding of apps that connect OSM with their own client (Tasking Manager)
  osmRequiredToMap: string;
  osmSameAccountKeepsHistory: string;
  osmReconnectTitle: string;
  osmReconnectText: string;
  connectWithOsm: string;
  notNowBackTo: string;
  loggedInAs: string;
  useAnotherAccount: string;
  accessAllTools: string;

  // ProfilePage
  myProfile: string;
  back: string;
  profileInformation: string;
  pictureUrl: string;
  firstName: string;
  lastName: string;
  email: string;
  emailManagedBy: string;
  language: string;
  connectedToOsm: string;
  saveChanges: string;
  saving: string;
  logOut: string;
  security: string;
  managePasswordPasskeys: string;
  dangerZone: string;
  deleteAccountWarning: string;
  deleteAccount: string;
  deleteConfirm: string;
  deleteComingSoon: string;
  accountCreated: string;
  accountDeleted: string;
  profileUpdated: string;

  // Public profile on Portal
  publicProfileTitle: string;
  publicProfileDescription: string;
  createPublicProfile: string;
  slugLabel: string;
  // {url} is filled in with the resulting public profile address.
  slugUrlPreview: string;
  publicProfileSubmit: string;
  publicProfileCreating: string;
  viewEditPublicProfile: string;
  redirectingToPortal: string;
  // {suggestion} is filled in with the alternative the backend proposes.
  slugTaken: string;
  useSuggestedSlug: string;
  publicProfileValidationError: string;
  publicProfileCooldown: string;
  publicProfileError: string;
  editUrl: string;
  // {date} is filled in with the localized date the cooldown ends.
  slugCooldownUntil: string;
  slugChangeBreaksLinks: string;
  slugUpdated: string;
  slugUpdateError: string;
  unpublishProfile: string;
  unpublishConfirmTitle: string;
  unpublishConfirmBody: string;
  unpublish: string;
  unpublishError: string;

  // Developer Settings
  developerSettings: string;
  apiAccessTokens: string;
  apiTokenWarning: string;
  generateToken: string;
  regenerateToken: string;
  revokeToken: string;
  tokenCreatedOn: string;
  tokenLastUsed: string;
  tokenNeverUsed: string;
  tokenShownOnce: string;
  tokenCopied: string;
  copyToken: string;
  iSavedIt: string;
  regenerateConfirm: string;
  revokeConfirm: string;
  noTokensYet: string;

  // Data deletion across HOT apps
  dataDeletionPanelTitle: string;
  dataDeletionTitle: string;
  dataDeletionDescription: string;
  dataDeletionPrivacyPolicy: string;
  dataDeletionRequestButton: string;
  dataDeletionConfirmTitle: string;
  dataDeletionAckEmail: string;
  dataDeletionAckContact: string;
  dataDeletionAckIrreversible: string;
  dataDeletionConfirmButton: string;
  dataDeletionSubmitting: string;
  dataDeletionSent: string;
  dataDeletionError: string;
  cancel: string;

  // Common
  login: string;
  no_existing_osm_account: string;

  // Teams & Organizations — navigation / layout
  // (optional: missing keys fall back to English via the t() helper)
  hotAccount?: string;
  navProfile?: string;
  navOrganizations?: string;
  navTeams?: string;
  navUsers?: string;
  navAdmin?: string;
  navOrgsToApprove?: string;
  navVerifiedUsers?: string;
  navNotifications?: string;

  // Notifications
  notifications?: string;
  noNotifications?: string;
  markRead?: string;
  markAllRead?: string;
  // {name} is replaced at runtime (t() does not interpolate).
  notifOrgApproved?: string;
  notifOrgRejected?: string;
  notifOrgNameApproved?: string;
  notifOrgNameRejected?: string;
  notifOrgEdited?: string;
  notifOrgDeleted?: string;
  notifTeamMemberJoined?: string;
  // {member} and {team} are replaced at runtime too.
  notifTeamMemberLeft?: string;
  // {member} and {name} are replaced at runtime.
  notifMemberLeft?: string;
  // {name} is replaced at runtime.
  notifMemberRemoved?: string;
  notifOrgInviteAccepted?: string;
  notifOrgInviteDeclined?: string;
  notifInviteAcceptedSelf?: string;
  notifInviteDeclinedSelf?: string;
  notifUserVerified?: string;
  notifUserUnverified?: string;
  notifOrgVerified?: string;
  notifOrgUnverified?: string;
  // Stands in for {member} when the departed member has no resolvable name.
  aMember?: string;

  // Organizations
  organizations?: string;
  organizationsSubtitle?: string;
  requestOrganization?: string;
  requestOrgTitle?: string;
  requestOrgIntro?: string;
  name?: string;
  orgNameHint?: string;
  contactEmail?: string;
  website?: string;
  description?: string;
  submitRequest?: string;
  orgRequestSubmitted?: string;
  noOrganizations?: string;

  // Invitations
  pendingInvitations?: string;
  invitedToJoin?: string;
  accept?: string;
  decline?: string;
  // (the "accepted" toast reuses `inviteAccepted` from the accept-invite page)
  inviteDeclined?: string;
  declineInviteTitle?: string;
  declineInviteConfirm?: string;

  // Teams
  teams?: string;
  teamsSubtitle?: string;
  createTeam?: string;
  createTeamTitle?: string;
  teamCreated?: string;
  memberIdsLabel?: string;
  memberIdsHint?: string;
  noTeams?: string;
  create?: string;

  // Group detail (shared)
  generalTab?: string;
  membersTab?: string;
  changeName?: string;
  nameChangePending?: string;
  nameChangeNeedsApproval?: string;
  avatarLabel?: string;
  bannerLabel?: string;
  changeBanner?: string;
  changeAvatar?: string;
  generalSaved?: string;
  publicGroup?: string;
  orgDraftLabel?: string;
  orgDraftHint?: string;
  orgPublicHint?: string;
  orgPublicHintPending?: string;
  orgVisibility?: string;
  orgVisibilityPublic?: string;
  orgVisibilityPrivate?: string;
  viewOrgPublicProfile?: string;
  orgLocaleBase?: string;
  orgLocaleEmpty?: string;
  orgLocaleUnsaved?: string;
  orgTagline?: string;
  orgTaglineCounter?: string;
  orgVideo?: string;
  orgVideoHint?: string;
  orgVideoInvalid?: string;
  orgBaseShownWhen?: string;
  orgNoTranslationsYet?: string;
  orgStartWithEnglish?: string;
  orgPortalLanguages?: string;
  orgAllLanguages?: string;
  markdownWrite?: string;
  markdownPreview?: string;
  markdownHint?: string;
  orgPublicProfileTab?: string;
  orgLocaleComplete?: string;
  orgLocalePartial?: string;
  orgAddLanguage?: string;
  orgRemoveTranslation?: string;
  orgRemoveTranslationTitle?: string;
  orgRemoveTranslationConfirm?: string;
  orgRemoveTranslationBtn?: string;
  orgViewInPortal?: string;
  orgRequiredFieldsMissing?: string;
  deleteGroupBtn?: string;
  deleteGroupConfirm?: string;
  deleteTeamTitle?: string;
  deleteOrgTitle?: string;
  teamDeleted?: string;
  orgDeleted?: string;

  // Members
  addMemberByEmail?: string;
  addMemberById?: string;
  hankoUserIdLabel?: string;
  inviteBtn?: string;
  addBtn?: string;
  removeMember?: string;
  leaveGroup?: string;
  removeMemberConfirm?: string;
  removeMemberDetail?: string;
  leaveGroupConfirm?: string;
  leaveGroupDetail?: string;
  transferOwnershipConfirm?: string;
  transferOwnershipDetail?: string;
  transferOwnershipBtn?: string;
  memberSince?: string;
  noMembers?: string;
  sentInvitations?: string;
  cancelInvite?: string;
  cancelInviteConfirm?: string;
  previous?: string;
  next?: string;

  // Member roles
  roleOwner?: string;
  roleManager?: string;
  roleMember?: string;

  // Group statuses
  statusPending?: string;
  statusPendingNameApproval?: string;
  statusApproved?: string;
  statusActive?: string;
  statusRejected?: string;

  // Accept invite page
  acceptingInvite?: string;
  inviteAccepted?: string;
  inviteFailed?: string;
  goToGroup?: string;
  noInviteToken?: string;

  // Admin tabs (users / organizations management)
  adminUsersTab?: string;
  adminOrganizationsTab?: string;
  makeAccountManager?: string;
  removeAccountManager?: string;
  approveBtn?: string;
  rejectBtn?: string;
  approveNameBtn?: string;
  rejectNameBtn?: string;

  // Organizations to approve (account area)
  orgsToApproveNoAccess?: string;
  noPendingOrgs?: string;
  review?: string;
  close?: string;
  rejectReason?: string;
  rejectReasonHint?: string;
  requestedOn?: string;
  requestedBy?: string;
  currentName?: string;
  proposedName?: string;
  orgApproved?: string;
  orgRejected?: string;
  orgNameApproved?: string;
  orgNameRejected?: string;
  searchOrganizationsLabel?: string;
  searchOrganizationsPlaceholder?: string;
  noManagedOrganizations?: string;
  // Organization verification (Orgs to approve)
  verified?: string;
  verifyOrgBtn?: string;
  unverifyOrgBtn?: string;
  verifyOrgConfirmTitle?: string;
  verifyOrgConfirmMessage?: string;
  unverifyOrgConfirmTitle?: string;
  unverifyOrgConfirmMessage?: string;
  orgVerifiedToast?: string;
  orgUnverifiedToast?: string;
  orgFilterAll?: string;
  orgFilterNeedsReview?: string;
  orgFilterApproved?: string;
  orgFilterRejected?: string;
  orgFilterVerified?: string;
  // Admin lists (Manage organizations, Verified users)
  orgStatusFilterLabel?: string;
  verificationFilterLabel?: string;
  verificationFilterAny?: string;
  resultsCount?: string;
  clearFilters?: string;
  noFilterResults?: string;
  moreActions?: string;
  openOrganization?: string;
  editOrgDetails?: string;
  reviewOrganization?: string;
  reviewOrgNotFound?: string;
  reviewOrgNothingToReview?: string;

  // Verified users (account area)
  verifiedUsers?: string;
  verifiedUsersNoAccess?: string;
  verifyUserBtn?: string;
  verifyUserTitle?: string;
  verifyUserConfirmTitle?: string;
  verifyUserConfirmMessage?: string;
  verifyUserIntro?: string;
  addVerifiedUserLabel?: string;
  addVerifiedUserBtn?: string;
  verifiedUserNotFound?: string;
  verifiedUserAlreadyVerified?: string;
  verifiedUserAdded?: string;
  searchVerifiedUsersLabel?: string;
  searchVerifiedUsersPlaceholder?: string;
  verifiedByLabel?: string;
  noVerifiedUsers?: string;
  removeVerifiedUserBtn?: string;
  removeVerifiedUserConfirmTitle?: string;
  removeVerifiedUserConfirmMessage?: string;
  verifiedUserRemoved?: string;

  // LearnWorlds account linking
  linkTitle: string;
  linkNoCoursesFor: string;
  linkNoCoursesGeneric: string;
  linkAskOtherEmail: string;
  linkOtherEmailPlaceholder: string;
  linkFindMyProgress: string;
  linkSearching: string;
  linkOnlyOnce: string;
  linkHelp: string;
  linkHelpLink: string;
  linkProfileTitle: string;
  linkProfileIntro: string;
  linkProfileSelect: string;
  linkProfileSubmit: string;
  linkProfileCreating: string;
  linkProfileInvalid: string;
  linkCodeTitle: string;
  linkVerify: string;
  linkVerifying: string;
  linkUseAnotherEmail: string;
  linkResendCode: string;
  linkStepOf: string;
  linkChooseTitle: string;
  linkChooseIntro: string;
  linkYesOtherEmail: string;
  linkNoImNew: string;
  linkWithLinkedIn: string;
  linkChooseHow: string;
  linkTooManyChecks: string;
  linkLinkedInNotFound: string;
  linkLinkedInUnverified: string;
  linkLinkedInFailed: string;
  linkEmailLabel: string;
  linkWhyCode: string;
  linkCodeLabel: string;
  linkSentCodeTo: string;
  linkGoToCourses: string;
  linkDoneFrom: string;
  linkDoneTitle: string;
  linkDoneCourses: string;
  linkDoneGeneric: string;
  linkEmailAlreadyYours: string;
  linkEmailTaken: string;
  linkEmailTakenTitle: string;
  linkSignInWithThatAccount: string;
  linkCodeSendFailed: string;
  linkCodeWrong: string;
  linkNoCoursesForEmail: string;
  linkFailed: string;
}

export const translations: Record<string, Translations> = {
  en: {
    welcomeTo: "Welcome to the HOT's",
    didYouHaveAccount: 'Do you already have an account?',
    ifPreviouslyUsed: 'If you have logged in',
    recoverData: 'before, you can recover your data.',
    yesRecoverAccount: 'Recover my existing account',
    continue: 'Continue',
    connectOsmAccount: 'Connect your OpenStreetMap account',
    connectSameOsm:
      'Connect with the same OSM account you used before to recover your',
    goBack: '← Go back',
    cancelOnboarding: 'Cancel',
    settingUpAccount: 'Setting up your account...',
    osmRequiredToMap:
      'To map you need to connect your OpenStreetMap account. Your edits are saved to OpenStreetMap under your name.',
    osmSameAccountKeepsHistory:
      'If you have used it before, connect the same account to keep your projects and history.',
    osmReconnectTitle: 'Reconnect your OpenStreetMap account',
    osmReconnectText:
      'The authorization of your OpenStreetMap account is no longer valid. Connect it again to keep mapping.',
    connectWithOsm: 'Connect with OpenStreetMap',
    notNowBackTo: 'Not now, go back to',
    loggedInAs: 'Logged in as',
    useAnotherAccount: 'Use another account',
    accessAllTools: 'Access all HOT tools and services',
    myProfile: 'My Profile',
    back: 'Back',
    profileInformation: 'Account Information',
    pictureUrl: 'Picture URL',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    emailManagedBy: 'Email is managed by your login provider',
    language: 'Language',
    connectedToOsm: 'Connected to OpenStreetMap',
    saveChanges: 'Save Changes',
    saving: 'Saving...',
    logOut: 'Log out',
    security: 'Security',
    managePasswordPasskeys:
      'Manage your password, passkeys, and active sessions.',
    dangerZone: 'Danger Zone',
    deleteAccountWarning:
      'Permanently delete your account and all associated data.',
    deleteAccount: 'Delete Account',
    deleteConfirm:
      'Are you sure you want to delete your account? This action cannot be undone.',
    deleteComingSoon: 'Account deletion will be available soon.',
    accountCreated: 'Account created',
    accountDeleted: 'Your account has been deleted successfully.',
    profileUpdated: 'Account updated successfully',
    publicProfileTitle: 'Public profile',
    publicProfileDescription:
      'Share who you are with the HOT community. Your public profile shows your name and your work across HOT tools.',
    createPublicProfile: 'Create public profile',
    slugLabel: 'Profile URL',
    slugUrlPreview: 'Your profile will be at {url}',
    publicProfileSubmit: 'Create public profile',
    publicProfileCreating: 'Creating...',
    viewEditPublicProfile: 'View / edit my public profile',
    redirectingToPortal: 'Redirecting to Portal…',
    slugTaken: 'That URL is already taken, try: {suggestion}',
    useSuggestedSlug: 'Use this one',
    publicProfileValidationError:
      'First name, last name and profile URL are all required.',
    publicProfileCooldown:
      'Your profile URL was changed recently. Try again later.',
    publicProfileError: 'Could not create your public profile',
    editUrl: 'Edit URL',
    slugCooldownUntil: 'You can change your profile URL again on {date}.',
    slugChangeBreaksLinks:
      'Changing your URL breaks every link to your old address — we do not redirect it.',
    slugUpdated: 'Profile URL updated',
    slugUpdateError: 'Could not update your profile URL',
    unpublishProfile: 'Unpublish profile',
    unpublishConfirmTitle: 'Unpublish your public profile?',
    unpublishConfirmBody:
      'Your public page stops being available to anyone. Your URL stays reserved for you, so you can publish again whenever you want.',
    unpublish: 'Unpublish',
    unpublishError: 'Could not unpublish your profile',
    developerSettings: 'Developer Settings',
    apiAccessTokens: 'API Access Tokens',
    apiTokenWarning:
      'Keep these tokens safe. Anyone with a token can access your account in the corresponding app.',
    generateToken: 'Generate Token',
    regenerateToken: 'Regenerate',
    revokeToken: 'Revoke',
    tokenCreatedOn: 'Created on',
    tokenLastUsed: 'Last used',
    tokenNeverUsed: 'Never used',
    tokenShownOnce: 'This token will not be shown again. Copy it now.',
    tokenCopied: 'Token copied!',
    copyToken: 'Copy Token',
    iSavedIt: "I've saved it",
    regenerateConfirm:
      'This will invalidate the previous token immediately. Continue?',
    revokeConfirm: 'This will permanently revoke this token. Continue?',
    noTokensYet: 'No tokens generated yet.',
    dataDeletionPanelTitle: 'Request Data Deletion',
    dataDeletionTitle: 'Data across HOT apps',
    dataDeletionDescription:
      'Request the permanent removal of your personal data from the entire HOT Tech Suite. For more information on how we handle your information, please review our',
    dataDeletionPrivacyPolicy: 'Privacy Policy',
    dataDeletionRequestButton: 'Request Deletion',
    dataDeletionConfirmTitle: 'Request data deletion',
    dataDeletionAckEmail:
      'I understand an email will be sent to HOT admins asking them to remove your data from all HOT apps.',
    dataDeletionAckContact:
      'I understand that they may contact me to coordinate my request.',
    dataDeletionAckIrreversible: 'I understand this action is irreversible',
    dataDeletionConfirmButton: 'Send request',
    dataDeletionSubmitting: 'Sending...',
    dataDeletionSent:
      'Request sent. HOT admins will contact you to coordinate.',
    dataDeletionError: 'Failed to send request. Please try again later.',
    cancel: 'Cancel',
    login: 'Login',
    no_existing_osm_account:
      "No existing account found for your OSM user. Please select 'Continue' to create a new account.",
    hotAccount: 'HOT Account',
    navProfile: 'Account',
    navOrganizations: 'Organizations',
    navTeams: 'Teams',
    navUsers: 'Users',
    navAdmin: 'Admin',
    navOrgsToApprove: 'Manage organizations',
    navVerifiedUsers: 'Manage marketplace',
    navNotifications: 'Notifications',
    notifications: 'Notifications',
    noNotifications: 'You have no notifications.',
    markRead: 'Mark as read',
    markAllRead: 'Mark all as read',
    notifOrgApproved: 'Your organization {name} was approved.',
    notifOrgRejected: 'Your organization {name} was not approved.',
    notifOrgNameApproved: 'Your name change to {name} was approved.',
    notifOrgNameRejected: 'Your name change to {name} was not approved.',
    notifOrgEdited: 'Your organization {name} was edited by a manager.',
    notifOrgDeleted: 'Your organization {name} was deleted by a manager.',
    notifTeamMemberJoined: 'You were added to the team {name}.',
    notifTeamMemberLeft: '{member} left the team {team}.',
    notifMemberLeft: '{member} left {name}.',
    notifMemberRemoved: 'You were removed from {name}.',
    notifOrgInviteAccepted: '{member} accepted the invitation to join {name}.',
    notifOrgInviteDeclined: '{member} declined the invitation to join {name}.',
    notifInviteAcceptedSelf: 'You joined {name}.',
    notifInviteDeclinedSelf: 'You declined the invitation to {name}.',
    notifUserVerified: 'You are now a vendor verified by HOT.',
    notifUserUnverified: 'You are no longer a vendor verified by HOT.',
    notifOrgVerified: '{name} is now a vendor verified by HOT.',
    notifOrgUnverified: '{name} is no longer a vendor verified by HOT.',
    aMember: 'A member',
    organizations: 'Organizations',
    organizationsSubtitle: 'Official organizations you belong to',
    requestOrganization: 'Request organization',
    requestOrgTitle: 'Request a new organization',
    requestOrgIntro:
      'New organizations require manager approval before activation. Once approved, you can invite team members and share projects.',
    name: 'Name',
    orgNameHint:
      "This is your organization's public name. Changing it after approval requires a review.",
    contactEmail: 'Contact email',
    website: 'Website',
    description: 'Description',
    submitRequest: 'Submit request',
    orgRequestSubmitted:
      'Your organization request was submitted and is pending approval.',
    noOrganizations: "You don't belong to any organizations yet.",
    pendingInvitations: 'Pending invitations',
    invitedToJoin: "You've been invited to join as a",
    accept: 'Accept',
    decline: 'Decline',
    inviteDeclined: 'Invitation declined.',
    declineInviteTitle: 'Decline this invitation?',
    declineInviteConfirm:
      "You won't join this organization. A manager will have to invite you again.",
    teams: 'Teams',
    teamsSubtitle: 'Informal teams you belong to',
    createTeam: 'Create team',
    createTeamTitle: 'Create a new team',
    teamCreated: 'Team created.',
    memberIdsLabel: 'Member IDs (optional)',
    memberIdsHint: 'Comma-separated Hanko user IDs',
    noTeams: "You don't belong to any teams yet.",
    create: 'Create',
    generalTab: 'General',
    membersTab: 'Members',
    changeName: 'Change name',
    nameChangePending: 'Name change pending approval',
    nameChangeNeedsApproval:
      'An administrator needs to approve the new name. Your organization keeps its current name until then.',
    avatarLabel: 'Avatar',
    bannerLabel: 'Banner',
    changeBanner: 'Change banner',
    changeAvatar: 'Change avatar',
    generalSaved: 'Changes saved.',
    publicGroup: 'Public',
    orgDraftLabel: 'Draft (private)',
    orgDraftHint:
      "Only members can see this organization. It isn't shown in Portal.",
    orgPublicHint: 'This organization is public in Portal.',
    orgPublicHintPending: "It will be public once it's approved.",
    orgVisibility: 'Visibility',
    orgVisibilityPublic: 'Public',
    orgVisibilityPrivate: 'Private',
    viewOrgPublicProfile: 'View public profile',
    orgLocaleBase: 'Base',
    orgLocaleEmpty: 'Empty',
    orgLocaleUnsaved: 'Unsaved changes',
    orgTagline: 'Tagline',
    orgTaglineCounter: '{count}/{max}',
    orgVideo: 'Video',
    orgVideoHint: 'YouTube link',
    orgVideoInvalid: 'Must be a YouTube video link',
    orgBaseShownWhen: "Shown when there's no translation",
    orgNoTranslationsYet:
      'Add more languages so visitors can read your profile in theirs.',
    orgStartWithEnglish:
      "Start with English: it's what visitors see when your profile isn't available in their language.",
    orgPortalLanguages: 'Portal languages',
    orgAllLanguages: 'All languages',
    markdownWrite: 'Write',
    markdownPreview: 'Preview',
    markdownHint:
      'Markdown supported: **bold**, *italic*, lists and [links](https://…).',
    orgPublicProfileTab: 'Public profile',
    orgLocaleComplete: 'Complete',
    orgLocalePartial: 'Partial',
    orgAddLanguage: 'Add language',
    orgRemoveTranslation: 'Remove translation',
    orgRemoveTranslationTitle: 'Remove {language} translation?',
    orgRemoveTranslationConfirm:
      'Visitors will see the {base} version instead. This applies when you save.',
    orgRemoveTranslationBtn: 'Remove',
    orgViewInPortal: 'View in Portal',
    orgRequiredFieldsMissing:
      'Fill in the required fields in the base language.',
    deleteGroupBtn: 'Delete',
    deleteGroupConfirm: 'Are you sure? This cannot be undone.',
    deleteTeamTitle: 'Delete team?',
    deleteOrgTitle: 'Delete organization?',
    teamDeleted: 'Team deleted.',
    orgDeleted: 'Organization deleted.',
    addMemberByEmail: 'Invite by email',
    addMemberById: 'Add member by ID',
    hankoUserIdLabel: 'Hanko user ID',
    inviteBtn: 'Invite',
    addBtn: 'Add',
    removeMember: 'Remove',
    leaveGroup: 'Leave',
    removeMemberConfirm: 'Remove this member?',
    removeMemberDetail:
      'They lose access to this group. You can add them back later.',
    leaveGroupConfirm: 'Leave this group?',
    leaveGroupDetail:
      'You lose access to this group. An owner or manager has to add you back.',
    transferOwnershipConfirm: 'Transfer ownership to this member?',
    transferOwnershipDetail:
      'They become the owner of this group and you become a manager.',
    transferOwnershipBtn: 'Transfer ownership',
    memberSince: 'Member since',
    noMembers: 'No members yet.',
    sentInvitations: 'Pending invitations',
    cancelInvite: 'Cancel',
    cancelInviteConfirm: 'Cancel this invitation?',
    previous: 'Previous',
    next: 'Next',
    roleOwner: 'Owner',
    roleManager: 'Manager',
    roleMember: 'Member',
    statusPending: 'Pending',
    statusPendingNameApproval: 'Pending name approval',
    statusApproved: 'Approved',
    statusActive: 'Active',
    statusRejected: 'Rejected',
    acceptingInvite: 'Accepting invitation...',
    inviteAccepted: 'Invitation accepted!',
    inviteFailed: 'Could not accept the invitation.',
    goToGroup: 'Go to organizations',
    noInviteToken: 'No invitation token provided.',
    adminUsersTab: 'Users',
    adminOrganizationsTab: 'Organizations',
    makeAccountManager: 'Make account manager',
    removeAccountManager: 'Remove account manager',
    approveBtn: 'Approve',
    rejectBtn: 'Reject',
    approveNameBtn: 'Approve name',
    rejectNameBtn: 'Reject name',
    orgsToApproveNoAccess:
      "You don't have permission to review organization requests.",
    noPendingOrgs: 'No organizations awaiting approval.',
    review: 'Review',
    close: 'Close',
    rejectReason: 'Reason for rejection',
    rejectReasonHint: 'Optional — shared with the requester',
    requestedOn: 'Requested',
    requestedBy: 'Requested by',
    currentName: 'Current name',
    proposedName: 'Proposed name',
    orgApproved: 'Organization approved.',
    orgRejected: 'Organization rejected.',
    orgNameApproved: 'Name change approved.',
    orgNameRejected: 'Name change rejected.',
    searchOrganizationsLabel: 'Search organizations',
    searchOrganizationsPlaceholder: 'Search organizations by name',
    noManagedOrganizations: 'There are no organizations yet.',
    verified: 'Verified vendor',
    verifyOrgBtn: 'Verify vendor',
    unverifyOrgBtn: 'Remove vendor verification',
    verifyOrgConfirmTitle: 'Verify vendor?',
    verifyOrgConfirmMessage: '{name} will show as a vendor verified by HOT, and its owners and managers will be notified.',
    unverifyOrgConfirmTitle: 'Remove vendor verification?',
    unverifyOrgConfirmMessage: '{name} will no longer show as a vendor verified by HOT, and its owners and managers will be notified.',
    orgVerifiedToast: 'Vendor verified.',
    orgUnverifiedToast: 'Vendor verification removed.',
    orgFilterAll: 'All',
    orgFilterNeedsReview: 'Needs review',
    orgFilterApproved: 'Approved',
    orgFilterRejected: 'Rejected',
    orgFilterVerified: 'Verified vendor',
    orgStatusFilterLabel: 'Status',
    verificationFilterLabel: 'Vendor',
    verificationFilterAny: 'Any',
    resultsCount: '{count} results',
    clearFilters: 'Clear filters',
    noFilterResults: 'Nothing matches your search and filters.',
    moreActions: 'More actions',
    openOrganization: 'Open organization',
    editOrgDetails: 'Edit details',
    reviewOrganization: 'Review organization',
    reviewOrgNotFound: "This organization doesn't exist or was renamed.",
    reviewOrgNothingToReview:
      'This organization has nothing waiting for review.',
    verifiedUsers: 'Verified vendors',
    verifiedUsersNoAccess: "You don't have permission to manage verified vendors.",
    verifyUserBtn: 'Verify vendor',
    verifyUserTitle: 'Verify a vendor',
    verifyUserConfirmTitle: 'Verify vendor?',
    verifyUserConfirmMessage: '{name} will show as a vendor verified by HOT, and they will be notified.',
    verifyUserIntro: 'Enter the email of an existing HOT account.',
    addVerifiedUserLabel: 'Email',
    addVerifiedUserBtn: 'Verify',
    verifiedUserNotFound: 'There is no HOT account with that email.',
    verifiedUserAlreadyVerified: 'This user is already a verified vendor.',
    verifiedUserAdded: 'Vendor verified.',
    searchVerifiedUsersLabel: 'Search verified vendors',
    searchVerifiedUsersPlaceholder: 'Search by name or email',
    verifiedByLabel: 'Verified by',
    noVerifiedUsers: 'There are no verified vendors yet.',
    removeVerifiedUserBtn: 'Remove vendor verification',
    removeVerifiedUserConfirmTitle: 'Remove vendor verification?',
    removeVerifiedUserConfirmMessage: '{name} will no longer show as a vendor verified by HOT, and they will be notified.',
    verifiedUserRemoved: 'Vendor verification removed.',
    linkTitle: 'Recover your courses',
    linkNoCoursesFor: 'We found no courses under this address:',
    linkNoCoursesGeneric: 'We found no courses under your account.',
    linkAskOtherEmail: 'Enter the email you used to sign in with. If you used Google, it is your Gmail address.',
    linkOtherEmailPlaceholder: 'your-other-email@example.com',
    linkFindMyProgress: 'Find my courses',
    linkSearching: 'Looking...',
    linkOnlyOnce: 'We only ask this once.',
    linkHelp: 'Questions or problems?',
    linkHelpLink: 'Send us a request',
    linkProfileTitle: 'Student profile',
    linkProfileIntro: 'This information helps us build more inclusive learning options.',
    linkProfileSelect: 'Select...',
    linkProfileSubmit: 'Continue to the courses',
    linkProfileCreating: 'Creating your account...',
    linkProfileInvalid: 'Some answers are not valid. Check them and try again.',
    linkCodeTitle: 'Confirm the address is yours',
    linkVerify: 'Verify and recover',
    linkVerifying: 'Verifying...',
    linkUseAnotherEmail: 'Use another email address',
    linkResendCode: 'Send the code again',
    linkDoneTitle: 'Done, your courses are back',
    linkDoneCourses: 'We found {count} courses under that address.',
    linkDoneGeneric: 'Your account is linked.',
    linkEmailAlreadyYours: 'That address is already on your account and verified.',
    linkEmailTaken: 'An email address can only belong to one HOT account. Sign in with that one and your courses will be waiting.',
    linkEmailTakenTitle: '{email} already has a HOT account',
    linkSignInWithThatAccount: 'Sign in with that account',
    linkCodeSendFailed: 'We could not send the code. Check the address and try again.',
    linkCodeWrong: 'That code is not right, or it has expired.',
    linkNoCoursesForEmail: 'We verified that address, but it has no courses associated.',
    linkFailed: 'Something went wrong. Please try again.',
    linkStepOf: 'Step {n} of 2',
    linkEmailLabel: 'The email you used for your courses',
    linkWhyCode: 'We ask for it to confirm the address is yours before moving your courses over.',
    linkCodeLabel: '6-digit code',
    linkSentCodeTo: 'We sent a 6-digit code to',
    linkGoToCourses: 'Go to my courses',
    linkDoneFrom: 'From now on you sign in to the Learning Center with your HOT account.',
    linkChooseTitle: 'Have you taken courses here before?',
    linkChooseIntro: 'There are no courses under the address you signed in with:',
    linkYesOtherEmail: 'With my email or with Google',
    linkNoImNew: 'No, I am new here',
    linkWithLinkedIn: 'With LinkedIn',
    linkChooseHow: 'If you have, choose how you used to sign in to the Learning Center:',
    linkTooManyChecks: 'Too many attempts. Please try again in an hour.',
    linkLinkedInNotFound: 'Your LinkedIn address has no courses here. Try another email.',
    linkLinkedInUnverified: 'LinkedIn did not confirm your address. Try another email.',
    linkLinkedInFailed: 'We could not check with LinkedIn. Please try again.',
  },
  es: {
    welcomeTo: "Bienvenido a HOT's",
    didYouHaveAccount: '¿Ya tienes una cuenta existente?',
    ifPreviouslyUsed: 'Si has iniciado sesión',
    recoverData: 'antes, puedes recuperar tus datos.',
    yesRecoverAccount: 'Recuperar mi cuenta existente',
    continue: 'Continuar',
    connectOsmAccount: 'Conecta tu cuenta de OpenStreetMap',
    connectSameOsm:
      'Conéctate con la misma cuenta OSM que usaste antes para recuperar tu',
    goBack: '← Volver',
    cancelOnboarding: 'Cancelar',
    settingUpAccount: 'Configurando tu cuenta...',
    osmRequiredToMap:
      'Para mapear necesitas conectar tu cuenta de OpenStreetMap. Tus ediciones se guardan en OpenStreetMap a tu nombre.',
    osmSameAccountKeepsHistory:
      'Si ya lo usabas, conecta la misma cuenta para conservar tus proyectos y tu historial.',
    osmReconnectTitle: 'Vuelve a conectar tu cuenta de OpenStreetMap',
    osmReconnectText:
      'La autorización de tu cuenta de OpenStreetMap ya no es válida. Conéctala de nuevo para seguir mapeando.',
    connectWithOsm: 'Conectar con OpenStreetMap',
    notNowBackTo: 'Ahora no, volver a',
    loggedInAs: 'Sesión iniciada como',
    useAnotherAccount: 'Usar otra cuenta',
    accessAllTools: 'Accede a todas las herramientas y servicios de HOT',
    myProfile: 'Mi Perfil',
    back: 'Volver',
    profileInformation: 'Información de la cuenta',
    pictureUrl: 'URL de imagen',
    firstName: 'Nombre',
    lastName: 'Apellido',
    email: 'Correo electrónico',
    emailManagedBy:
      'El correo es administrado por tu proveedor de inicio de sesión',
    language: 'Idioma',
    connectedToOsm: 'Conectado a OpenStreetMap',
    saveChanges: 'Guardar Cambios',
    saving: 'Guardando...',
    logOut: 'Cerrar sesión',
    security: 'Seguridad',
    managePasswordPasskeys:
      'Administra tu contraseña, passkeys y sesiones activas.',
    dangerZone: 'Zona de Peligro',
    deleteAccountWarning:
      'Elimina permanentemente tu cuenta y todos los datos asociados.',
    deleteAccount: 'Eliminar Cuenta',
    deleteConfirm:
      '¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.',
    deleteComingSoon: 'La eliminación de cuenta estará disponible pronto.',
    accountCreated: 'Cuenta creada',
    accountDeleted: 'Tu cuenta ha sido eliminada exitosamente.',
    profileUpdated: 'Cuenta actualizada exitosamente',
    publicProfileTitle: 'Perfil público',
    publicProfileDescription:
      'Contá quién sos a la comunidad de HOT. Tu perfil público muestra tu nombre y tu trabajo en las herramientas de HOT.',
    createPublicProfile: 'Crear perfil público',
    slugLabel: 'URL del perfil',
    slugUrlPreview: 'Tu perfil va a estar en {url}',
    publicProfileSubmit: 'Crear perfil público',
    publicProfileCreating: 'Creando...',
    viewEditPublicProfile: 'Ver / editar mi perfil público',
    redirectingToPortal: 'Redirigiendo a Portal…',
    slugTaken: 'Esa URL ya está en uso, probá: {suggestion}',
    useSuggestedSlug: 'Usar esta',
    publicProfileValidationError:
      'Nombre, apellido y URL del perfil son obligatorios.',
    publicProfileCooldown:
      'Cambiaste la URL de tu perfil hace poco. Probá de nuevo más adelante.',
    publicProfileError: 'No pudimos crear tu perfil público',
    editUrl: 'Editar URL',
    slugCooldownUntil: 'Vas a poder cambiar la URL de tu perfil el {date}.',
    slugChangeBreaksLinks:
      'Cambiar la URL rompe todos los links a tu dirección anterior: no la redirigimos.',
    slugUpdated: 'URL del perfil actualizada',
    slugUpdateError: 'No pudimos actualizar la URL de tu perfil',
    unpublishProfile: 'Despublicar perfil',
    unpublishConfirmTitle: '¿Despublicar tu perfil público?',
    unpublishConfirmBody:
      'Tu página pública deja de estar disponible para todo el mundo. Tu URL queda reservada, así que podés volver a publicarla cuando quieras.',
    unpublish: 'Despublicar',
    unpublishError: 'No pudimos despublicar tu perfil',
    developerSettings: 'Configuración de Desarrollador',
    apiAccessTokens: 'Tokens de acceso API',
    apiTokenWarning:
      'Mantén estos tokens seguros. Cualquiera con un token puede acceder a tu cuenta en la aplicación correspondiente.',
    generateToken: 'Generar Token',
    regenerateToken: 'Regenerar',
    revokeToken: 'Revocar',
    tokenCreatedOn: 'Creado el',
    tokenLastUsed: 'Último uso',
    tokenNeverUsed: 'Nunca usado',
    tokenShownOnce: 'Este token no se mostrará de nuevo. Cópialo ahora.',
    tokenCopied: '¡Token copiado!',
    copyToken: 'Copiar Token',
    iSavedIt: 'Ya lo guardé',
    regenerateConfirm:
      'Esto invalidará el token anterior inmediatamente. ¿Continuar?',
    revokeConfirm: 'Esto revocará permanentemente este token. ¿Continuar?',
    noTokensYet: 'No hay tokens generados aún.',
    dataDeletionPanelTitle: 'Solicitar eliminación de datos',
    dataDeletionTitle: 'Datos en las apps de HOT',
    dataDeletionDescription:
      'Solicitá la eliminación permanente de tus datos personales de todo el HOT Tech Suite. Para más información sobre cómo manejamos tu información, consultá nuestra',
    dataDeletionPrivacyPolicy: 'Política de Privacidad',
    dataDeletionRequestButton: 'Solicitar eliminación',
    dataDeletionConfirmTitle: 'Solicitar eliminación de datos',
    dataDeletionAckEmail:
      'Entiendo que se enviará un email a los administradores de HOT pidiéndoles que eliminen mis datos de todas las apps de HOT.',
    dataDeletionAckContact:
      'Entiendo que pueden contactarme para coordinar mi solicitud.',
    dataDeletionAckIrreversible: 'Entiendo que esta acción es irreversible',
    dataDeletionConfirmButton: 'Enviar solicitud',
    dataDeletionSubmitting: 'Enviando...',
    dataDeletionSent:
      'Tu solicitud fue enviada. Los administradores de HOT te contactarán si necesitan más información.',
    dataDeletionError:
      'No se pudo enviar la solicitud. Por favor intentá de nuevo.',
    cancel: 'Cancelar',
    login: 'Inicio de sesión',
    no_existing_osm_account:
      "No se encontró una cuenta existente para tu usuario de OSM. Por favor selecciona 'Continuar' para crear una nueva cuenta.",
    hotAccount: 'Cuenta HOT',
    navProfile: 'Cuenta',
    navOrganizations: 'Organizaciones',
    navTeams: 'Equipos',
    navUsers: 'Usuarios',
    navAdmin: 'Admin',
    navOrgsToApprove: 'Gestionar organizaciones',
    navVerifiedUsers: 'Gestionar marketplace',
    navNotifications: 'Notificaciones',
    notifications: 'Notificaciones',
    noNotifications: 'No tienes notificaciones.',
    markRead: 'Marcar como leída',
    markAllRead: 'Marcar todas como leídas',
    notifOrgApproved: 'Tu organización {name} fue aprobada.',
    notifOrgRejected: 'Tu organización {name} no fue aprobada.',
    notifOrgNameApproved: 'Tu cambio de nombre a {name} fue aprobado.',
    notifOrgNameRejected: 'Tu cambio de nombre a {name} no fue aprobado.',
    notifOrgEdited: 'Tu organización {name} fue editada por un gestor.',
    notifOrgDeleted: 'Tu organización {name} fue eliminada por un gestor.',
    notifTeamMemberJoined: 'Te agregaron al equipo {name}.',
    notifTeamMemberLeft: '{member} dejó el equipo {team}.',
    notifMemberLeft: '{member} salió de {name}.',
    notifMemberRemoved: 'Te eliminaron de {name}.',
    notifOrgInviteAccepted:
      '{member} aceptó la invitación para unirse a {name}.',
    notifOrgInviteDeclined:
      '{member} rechazó la invitación para unirse a {name}.',
    notifInviteAcceptedSelf: 'Te uniste a {name}.',
    notifInviteDeclinedSelf: 'Rechazaste la invitación a {name}.',
    notifUserVerified: 'HOT te verificó como proveedor.',
    notifUserUnverified: 'HOT quitó tu verificación de proveedor.',
    notifOrgVerified: 'HOT verificó a {name} como proveedor.',
    notifOrgUnverified: '{name} ya no es un proveedor verificado por HOT.',
    aMember: 'Un miembro',
    organizations: 'Organizaciones',
    organizationsSubtitle: 'Organizaciones oficiales a las que perteneces',
    requestOrganization: 'Solicitar organización',
    requestOrgTitle: 'Solicitar una nueva organización',
    requestOrgIntro:
      'Las nuevas organizaciones requieren la aprobación de un gestor antes de activarse. Una vez aprobada, podrás invitar a miembros del equipo y compartir proyectos.',
    name: 'Nombre',
    orgNameHint:
      'Este es el nombre público de tu organización. Cambiarlo después de la aprobación requiere una revisión.',
    contactEmail: 'Correo de contacto',
    website: 'Sitio web',
    description: 'Descripción',
    submitRequest: 'Enviar solicitud',
    orgRequestSubmitted:
      'Tu solicitud de organización fue enviada y está pendiente de aprobación.',
    noOrganizations: 'Todavía no perteneces a ninguna organización.',
    pendingInvitations: 'Invitaciones pendientes',
    invitedToJoin: 'Te invitaron a unirte como',
    accept: 'Aceptar',
    decline: 'Rechazar',
    inviteDeclined: 'Invitación rechazada.',
    declineInviteTitle: '¿Rechazar esta invitación?',
    declineInviteConfirm:
      'No te unirás a esta organización. Un gestor tendrá que invitarte de nuevo.',
    teams: 'Equipos',
    teamsSubtitle: 'Equipos informales a los que perteneces',
    createTeam: 'Crear equipo',
    createTeamTitle: 'Crear un nuevo equipo',
    teamCreated: 'Equipo creado.',
    memberIdsLabel: 'IDs de miembros (opcional)',
    memberIdsHint: 'IDs de usuario de Hanko separados por comas',
    noTeams: 'Todavía no perteneces a ningún equipo.',
    create: 'Crear',
    generalTab: 'General',
    membersTab: 'Miembros',
    changeName: 'Cambiar nombre',
    nameChangePending: 'Cambio de nombre pendiente de aprobación',
    nameChangeNeedsApproval:
      'Un administrador tiene que aprobar el nuevo nombre. Hasta entonces, tu organización mantiene su nombre actual.',
    avatarLabel: 'Avatar',
    bannerLabel: 'Banner',
    changeBanner: 'Cambiar banner',
    changeAvatar: 'Cambiar avatar',
    generalSaved: 'Cambios guardados.',
    publicGroup: 'Público',
    orgDraftLabel: 'Borrador (privada)',
    orgDraftHint:
      'Solo los miembros pueden ver esta organización. No se muestra en Portal.',
    orgPublicHint: 'Esta organización es pública en Portal.',
    orgPublicHintPending: 'Será pública cuando la aprueben.',
    orgVisibility: 'Visibilidad',
    orgVisibilityPublic: 'Pública',
    orgVisibilityPrivate: 'Privada',
    viewOrgPublicProfile: 'Ver perfil público',
    orgLocaleBase: 'Base',
    orgLocaleEmpty: 'Vacía',
    orgLocaleUnsaved: 'Cambios sin guardar',
    orgTagline: 'Lema',
    orgTaglineCounter: '{count}/{max}',
    orgVideo: 'Video',
    orgVideoHint: 'Enlace de YouTube',
    orgVideoInvalid: 'Debe ser un enlace a un video de YouTube',
    orgBaseShownWhen: 'Se muestra cuando no hay traducción',
    orgNoTranslationsYet:
      'Agrega más idiomas para que quienes visiten lean tu perfil en el suyo.',
    orgStartWithEnglish:
      'Empieza por el inglés: es lo que ven quienes visitan cuando tu perfil no está disponible en su idioma.',
    orgPortalLanguages: 'Idiomas de Portal',
    orgAllLanguages: 'Todos los idiomas',
    markdownWrite: 'Escribir',
    markdownPreview: 'Vista previa',
    markdownHint:
      'Admite Markdown: **negrita**, *cursiva*, listas y [enlaces](https://…).',
    orgPublicProfileTab: 'Perfil público',
    orgLocaleComplete: 'Completa',
    orgLocalePartial: 'Parcial',
    orgAddLanguage: 'Agregar idioma',
    orgRemoveTranslation: 'Eliminar traducción',
    orgRemoveTranslationTitle: '¿Eliminar la traducción ({language})?',
    orgRemoveTranslationConfirm:
      'Quienes visiten verán la versión base ({base}). Se aplica al guardar.',
    orgRemoveTranslationBtn: 'Eliminar',
    orgViewInPortal: 'Ver en Portal',
    orgRequiredFieldsMissing:
      'Completa los campos obligatorios en el idioma base.',
    deleteGroupBtn: 'Eliminar',
    deleteGroupConfirm: '¿Estás seguro? Esto no se puede deshacer.',
    deleteTeamTitle: '¿Eliminar equipo?',
    deleteOrgTitle: '¿Eliminar organización?',
    teamDeleted: 'Equipo eliminado.',
    orgDeleted: 'Organización eliminada.',
    addMemberByEmail: 'Invitar por email',
    addMemberById: 'Agregar miembro por ID',
    hankoUserIdLabel: 'ID de usuario Hanko',
    inviteBtn: 'Invitar',
    addBtn: 'Agregar',
    removeMember: 'Quitar',
    leaveGroup: 'Salir',
    removeMemberConfirm: '¿Quitar a este miembro?',
    removeMemberDetail:
      'Perderá el acceso a este grupo. Puedes volver a agregarlo más tarde.',
    leaveGroupConfirm: '¿Salir de este grupo?',
    leaveGroupDetail:
      'Perderás el acceso a este grupo. Un propietario o gestor tendrá que volver a agregarte.',
    transferOwnershipConfirm: '¿Transferir la propiedad a este miembro?',
    transferOwnershipDetail:
      'Pasará a ser propietario de este grupo y tú pasarás a ser gestor.',
    transferOwnershipBtn: 'Transferir la propiedad',
    memberSince: 'Miembro desde',
    noMembers: 'Todavía no hay miembros.',
    sentInvitations: 'Invitaciones enviadas',
    cancelInvite: 'Cancelar',
    cancelInviteConfirm: '¿Cancelar esta invitación?',
    previous: 'Anterior',
    next: 'Siguiente',
    roleOwner: 'Propietario',
    roleManager: 'Gestor',
    roleMember: 'Miembro',
    statusPending: 'Pendiente',
    statusPendingNameApproval: 'Cambio de nombre pendiente',
    statusApproved: 'Aprobada',
    statusActive: 'Activa',
    statusRejected: 'Rechazada',
    acceptingInvite: 'Aceptando invitación...',
    inviteAccepted: '¡Invitación aceptada!',
    inviteFailed: 'No se pudo aceptar la invitación.',
    goToGroup: 'Ir a organizaciones',
    noInviteToken: 'No se proporcionó un token de invitación.',
    adminUsersTab: 'Usuarios',
    adminOrganizationsTab: 'Organizaciones',
    makeAccountManager: 'Hacer gestor de cuentas',
    removeAccountManager: 'Quitar gestor de cuentas',
    orgsToApproveNoAccess:
      'No tienes permiso para revisar solicitudes de organizaciones.',
    noPendingOrgs: 'No hay organizaciones pendientes de aprobación.',
    review: 'Revisar',
    close: 'Cerrar',
    rejectReason: 'Motivo del rechazo',
    rejectReasonHint: 'Opcional — se comparte con quien lo solicitó',
    requestedOn: 'Solicitada',
    requestedBy: 'Solicitada por',
    currentName: 'Nombre actual',
    proposedName: 'Nombre propuesto',
    orgApproved: 'Organización aprobada.',
    orgRejected: 'Organización rechazada.',
    orgNameApproved: 'Cambio de nombre aprobado.',
    orgNameRejected: 'Cambio de nombre rechazado.',
    searchOrganizationsLabel: 'Buscar organizaciones',
    searchOrganizationsPlaceholder: 'Buscar organizaciones por nombre',
    noManagedOrganizations: 'Todavía no hay organizaciones.',
    verified: 'Proveedor verificado',
    verifyOrgBtn: 'Verificar proveedor',
    unverifyOrgBtn: 'Quitar verificación de proveedor',
    verifyOrgConfirmTitle: '¿Verificar proveedor?',
    verifyOrgConfirmMessage: '{name} se mostrará como proveedor verificado por HOT y se avisará a sus propietarios y administradores.',
    unverifyOrgConfirmTitle: '¿Quitar la verificación de proveedor?',
    unverifyOrgConfirmMessage: '{name} dejará de mostrarse como proveedor verificado por HOT y se avisará a sus propietarios y administradores.',
    orgVerifiedToast: 'Proveedor verificado.',
    orgUnverifiedToast: 'Verificación de proveedor quitada.',
    orgFilterAll: 'Todas',
    orgFilterNeedsReview: 'Para revisar',
    orgFilterApproved: 'Aprobadas',
    orgFilterRejected: 'Rechazadas',
    orgFilterVerified: 'Proveedor verificado',
    orgStatusFilterLabel: 'Estado',
    verificationFilterLabel: 'Proveedor',
    verificationFilterAny: 'Cualquiera',
    resultsCount: '{count} resultados',
    clearFilters: 'Limpiar filtros',
    noFilterResults: 'Nada coincide con tu búsqueda y filtros.',
    moreActions: 'Más acciones',
    openOrganization: 'Abrir organización',
    editOrgDetails: 'Editar detalles',
    reviewOrganization: 'Revisar organización',
    reviewOrgNotFound: 'Esta organización no existe o cambió de nombre.',
    reviewOrgNothingToReview:
      'Esta organización no tiene nada pendiente de revisión.',
    verifiedUsers: 'Proveedores verificados',
    verifiedUsersNoAccess: 'No tenés permiso para gestionar proveedores verificados.',
    verifyUserBtn: 'Verificar proveedor',
    verifyUserTitle: 'Verificar un proveedor',
    verifyUserConfirmTitle: '¿Verificar proveedor?',
    verifyUserConfirmMessage:
      '{name} se mostrará como proveedor verificado por HOT y se le enviará una notificación.',
    verifyUserIntro: 'Ingresá el email de una cuenta de HOT existente.',
    addVerifiedUserLabel: 'Email',
    addVerifiedUserBtn: 'Verificar',
    verifiedUserNotFound: 'No existe una cuenta de HOT con ese email.',
    verifiedUserAlreadyVerified: 'Este usuario ya es un proveedor verificado.',
    verifiedUserAdded: 'Proveedor verificado.',
    searchVerifiedUsersLabel: 'Buscar proveedores verificados',
    searchVerifiedUsersPlaceholder: 'Buscar por nombre o email',
    verifiedByLabel: 'Verificado por',
    noVerifiedUsers: 'Todavía no hay proveedores verificados.',
    removeVerifiedUserBtn: 'Quitar verificación de proveedor',
    removeVerifiedUserConfirmTitle: '¿Quitar la verificación de proveedor?',
    removeVerifiedUserConfirmMessage: '{name} dejará de mostrarse como proveedor verificado por HOT y se le enviará una notificación.',
    verifiedUserRemoved: 'Verificación de proveedor quitada.',
    approveBtn: 'Aprobar',
    rejectBtn: 'Rechazar',
    approveNameBtn: 'Aprobar nombre',
    rejectNameBtn: 'Rechazar nombre',
    linkTitle: 'Recupera tus cursos',
    linkNoCoursesFor: 'No encontramos cursos con este correo:',
    linkNoCoursesGeneric: 'No encontramos cursos asociados a tu cuenta.',
    linkAskOtherEmail: 'Escribe el correo con el que entrabas. Si usabas Google, es tu dirección de Gmail.',
    linkOtherEmailPlaceholder: 'tu-otro-correo@ejemplo.com',
    linkFindMyProgress: 'Buscar mis cursos',
    linkSearching: 'Buscando...',
    linkOnlyOnce: 'Te lo preguntamos una sola vez.',
    linkHelp: '¿Dudas o problemas?',
    linkHelpLink: 'Envíanos una solicitud',
    linkProfileTitle: 'Perfil de estudiante',
    linkProfileIntro: 'Esta información nos ayuda a crear opciones de aprendizaje más inclusivas.',
    linkProfileSelect: 'Selecciona...',
    linkProfileSubmit: 'Continuar a los cursos',
    linkProfileCreating: 'Creando tu cuenta...',
    linkProfileInvalid: 'Algunas respuestas no son válidas. Revísalas e intenta de nuevo.',
    linkCodeTitle: 'Confirma que ese correo es tuyo',
    linkVerify: 'Verificar y recuperar',
    linkVerifying: 'Verificando...',
    linkUseAnotherEmail: 'Usar otro correo',
    linkResendCode: 'Reenviar el código',
    linkDoneTitle: 'Listo, recuperamos tus cursos',
    linkDoneCourses: 'Encontramos {count} cursos en ese correo.',
    linkDoneGeneric: 'Tu cuenta quedó vinculada.',
    linkEmailAlreadyYours: 'Ese correo ya está en tu cuenta y verificado.',
    linkEmailTaken: 'Un correo solo puede pertenecer a una cuenta HOT. Entra con esa y tus cursos van a estar ahí.',
    linkEmailTakenTitle: '{email} ya tiene una cuenta HOT',
    linkSignInWithThatAccount: 'Iniciar sesión con esa cuenta',
    linkCodeSendFailed: 'No pudimos enviar el código. Revisa la dirección e inténtalo de nuevo.',
    linkCodeWrong: 'El código no es correcto, o ya venció.',
    linkNoCoursesForEmail: 'Verificamos ese correo, pero no tiene cursos asociados.',
    linkFailed: 'Algo salió mal. Inténtalo de nuevo.',
    linkStepOf: 'Paso {n} de 2',
    linkEmailLabel: 'El correo con el que hiciste los cursos',
    linkWhyCode: 'Te lo pedimos para confirmar que ese correo es tuyo antes de traer tus cursos.',
    linkCodeLabel: 'Código de 6 dígitos',
    linkSentCodeTo: 'Enviamos un código de 6 dígitos a',
    linkGoToCourses: 'Ir a mis cursos',
    linkDoneFrom: 'A partir de ahora entras al Learning Center con tu cuenta HOT.',
    linkChooseTitle: '¿Ya hiciste cursos antes?',
    linkChooseIntro: 'No hay cursos asociados al correo con el que entraste:',
    linkYesOtherEmail: 'Con mi correo o con Google',
    linkNoImNew: 'No, soy nuevo',
    linkWithLinkedIn: 'Con LinkedIn',
    linkChooseHow: 'Si ya los hiciste, elige cómo entrabas al Learning Center:',
    linkTooManyChecks: 'Demasiados intentos. Inténtalo de nuevo en una hora.',
    linkLinkedInNotFound: 'Tu correo de LinkedIn no tiene cursos aquí. Prueba con otro correo.',
    linkLinkedInUnverified: 'LinkedIn no confirmó tu correo. Prueba con otro correo.',
    linkLinkedInFailed: 'No pudimos consultar a LinkedIn. Inténtalo de nuevo.',
  },
  fr: {
    welcomeTo: "Bienvenue sur HOT's",
    didYouHaveAccount: 'Avez-vous déjà un compte ?',
    ifPreviouslyUsed: 'Si vous vous êtes déjà connecté',
    recoverData: 'avant, vous pouvez récupérer vos données.',
    yesRecoverAccount: 'Récupérer mon compte existant',
    continue: 'Continuer',
    connectOsmAccount: 'Connectez votre compte OpenStreetMap',
    connectSameOsm:
      'Connectez-vous avec le même compte OSM que vous avez utilisé auparavant pour récupérer votre',
    goBack: '← Retour',
    cancelOnboarding: 'Annuler',
    settingUpAccount: 'Configuration de votre compte...',
    osmRequiredToMap:
      'Pour cartographier, vous devez connecter votre compte OpenStreetMap. Vos modifications sont enregistrées dans OpenStreetMap à votre nom.',
    osmSameAccountKeepsHistory:
      "Si vous l'avez déjà utilisé, connectez le même compte pour conserver vos projets et votre historique.",
    osmReconnectTitle: 'Reconnectez votre compte OpenStreetMap',
    osmReconnectText:
      "L'autorisation de votre compte OpenStreetMap n'est plus valide. Connectez-le à nouveau pour continuer à cartographier.",
    connectWithOsm: 'Se connecter avec OpenStreetMap',
    notNowBackTo: 'Pas maintenant, revenir à',
    loggedInAs: 'Connecté en tant que',
    useAnotherAccount: 'Utiliser un autre compte',
    accessAllTools: 'Accédez à tous les outils et services HOT',
    myProfile: 'Mon Profil',
    back: 'Retour',
    profileInformation: 'Informations du compte',
    pictureUrl: "URL de l'image",
    firstName: 'Prénom',
    lastName: 'Nom',
    email: 'Email',
    emailManagedBy: "L'email est géré par votre fournisseur de connexion",
    language: 'Langue',
    connectedToOsm: 'Connecté à OpenStreetMap',
    saveChanges: 'Enregistrer les Modifications',
    saving: 'Enregistrement...',
    logOut: 'Se déconnecter',
    security: 'Sécurité',
    managePasswordPasskeys:
      'Gérez votre mot de passe, passkeys et sessions actives.',
    dangerZone: 'Zone Dangereuse',
    deleteAccountWarning:
      'Supprimer définitivement votre compte et toutes les données associées.',
    deleteAccount: 'Supprimer le Compte',
    deleteConfirm:
      'Êtes-vous sûr de vouloir supprimer votre compte ? Cette action ne peut pas être annulée.',
    deleteComingSoon: 'La suppression de compte sera bientôt disponible.',
    accountCreated: 'Compte créé',
    accountDeleted: 'Votre compte a été supprimé avec succès.',
    profileUpdated: 'Compte mis à jour avec succès',
    publicProfileTitle: 'Profil public',
    publicProfileDescription:
      'Présentez-vous à la communauté HOT. Votre profil public affiche votre nom et votre travail sur les outils HOT.',
    createPublicProfile: 'Créer un profil public',
    slugLabel: 'URL du profil',
    slugUrlPreview: 'Votre profil sera à {url}',
    publicProfileSubmit: 'Créer un profil public',
    publicProfileCreating: 'Création...',
    viewEditPublicProfile: 'Voir / modifier mon profil public',
    redirectingToPortal: 'Redirection vers Portal…',
    slugTaken: 'Cette URL est déjà prise, essayez : {suggestion}',
    useSuggestedSlug: 'Utiliser celle-ci',
    publicProfileValidationError:
      'Le prénom, le nom et l’URL du profil sont obligatoires.',
    publicProfileCooldown:
      'Vous avez changé l’URL de votre profil récemment. Réessayez plus tard.',
    publicProfileError: 'Impossible de créer votre profil public',
    editUrl: 'Modifier l’URL',
    slugCooldownUntil:
      'Vous pourrez changer l’URL de votre profil à nouveau le {date}.',
    slugChangeBreaksLinks:
      'Changer votre URL casse tous les liens vers votre ancienne adresse : nous ne la redirigeons pas.',
    slugUpdated: 'URL du profil mise à jour',
    slugUpdateError: 'Impossible de mettre à jour l’URL de votre profil',
    unpublishProfile: 'Dépublier le profil',
    unpublishConfirmTitle: 'Dépublier votre profil public ?',
    unpublishConfirmBody:
      'Votre page publique ne sera plus accessible à personne. Votre URL reste réservée, vous pourrez donc republier quand vous le souhaitez.',
    unpublish: 'Dépublier',
    unpublishError: 'Impossible de dépublier votre profil',
    developerSettings: 'Paramètres Développeur',
    apiAccessTokens: "Tokens d'accès API",
    apiTokenWarning:
      "Gardez ces tokens en sécurité. Toute personne possédant un token peut accéder à votre compte dans l'application correspondante.",
    generateToken: 'Générer un Token',
    regenerateToken: 'Régénérer',
    revokeToken: 'Révoquer',
    tokenCreatedOn: 'Créé le',
    tokenLastUsed: 'Dernière utilisation',
    tokenNeverUsed: 'Jamais utilisé',
    tokenShownOnce: 'Ce token ne sera plus affiché. Copiez-le maintenant.',
    tokenCopied: 'Token copié !',
    copyToken: 'Copier le Token',
    iSavedIt: "Je l'ai sauvegardé",
    regenerateConfirm:
      'Cela invalidera immédiatement le token précédent. Continuer ?',
    revokeConfirm: 'Cela révoquera définitivement ce token. Continuer ?',
    noTokensYet: "Aucun token généré pour l'instant.",
    dataDeletionPanelTitle: 'Demander la suppression des données',
    dataDeletionTitle: 'Données sur les apps HOT',
    dataDeletionDescription:
      "Demandez la suppression définitive de vos données personnelles de l'ensemble de la HOT Tech Suite. Pour plus d'informations sur la façon dont nous traitons vos données, consultez notre",
    dataDeletionPrivacyPolicy: 'Politique de confidentialité',
    dataDeletionRequestButton: 'Demander la suppression',
    dataDeletionConfirmTitle: 'Demander la suppression des données',
    dataDeletionAckEmail:
      "Je comprends qu'un email sera envoyé aux administrateurs de HOT pour leur demander de supprimer mes données de toutes les apps HOT.",
    dataDeletionAckContact:
      "Je comprends qu'ils pourraient me contacter pour coordonner ma demande.",
    dataDeletionAckIrreversible:
      'Je comprends que cette action est irréversible',
    dataDeletionConfirmButton: 'Envoyer la demande',
    dataDeletionSubmitting: 'Envoi en cours...',
    dataDeletionSent:
      'Votre demande a été envoyée. Les administrateurs de HOT vous contacteront si nécessaire.',
    dataDeletionError: "Impossible d'envoyer la demande. Veuillez réessayer.",
    cancel: 'Annuler',
    login: 'Connexion',
    no_existing_osm_account:
      "Aucun compte existant trouvé pour votre utilisateur OSM. Veuillez sélectionner 'Continuer' pour créer un nouveau compte.",
    hotAccount: 'Compte HOT',
    navProfile: 'Compte',
    navOrganizations: 'Organisations',
    navTeams: 'Équipes',
    navUsers: 'Utilisateurs',
    navAdmin: 'Admin',
    navOrgsToApprove: 'Gérer les organisations',
    navVerifiedUsers: 'Gérer le marketplace',
    navNotifications: 'Notifications',
    notifications: 'Notifications',
    noNotifications: "Vous n'avez aucune notification.",
    markRead: 'Marquer comme lu',
    markAllRead: 'Tout marquer comme lu',
    notifOrgApproved: 'Votre organisation {name} a été approuvée.',
    notifOrgRejected: "Votre organisation {name} n'a pas été approuvée.",
    notifOrgNameApproved: 'Votre changement de nom en {name} a été approuvé.',
    notifOrgNameRejected:
      "Votre changement de nom en {name} n'a pas été approuvé.",
    notifOrgEdited:
      'Votre organisation {name} a été modifiée par un gestionnaire.',
    notifOrgDeleted:
      'Votre organisation {name} a été supprimée par un gestionnaire.',
    notifTeamMemberJoined: "Vous avez été ajouté à l'équipe {name}.",
    notifTeamMemberLeft: "{member} a quitté l'équipe {team}.",
    notifMemberLeft: '{member} a quitté {name}.',
    notifMemberRemoved: 'Vous avez été retiré de {name}.',
    notifOrgInviteAccepted:
      "{member} a accepté l'invitation à rejoindre {name}.",
    notifOrgInviteDeclined:
      "{member} a refusé l'invitation à rejoindre {name}.",
    notifInviteAcceptedSelf: 'Vous avez rejoint {name}.',
    notifInviteDeclinedSelf: "Vous avez refusé l'invitation à {name}.",
    notifUserVerified: 'Vous êtes maintenant un fournisseur vérifié par HOT.',
    notifUserUnverified: "Vous n'êtes plus un fournisseur vérifié par HOT.",
    notifOrgVerified: '{name} est maintenant un fournisseur vérifié par HOT.',
    notifOrgUnverified: "{name} n'est plus un fournisseur vérifié par HOT.",
    aMember: 'Un membre',
    organizations: 'Organisations',
    organizationsSubtitle: 'Organisations officielles dont vous faites partie',
    requestOrganization: 'Demander une organisation',
    requestOrgTitle: 'Demander une nouvelle organisation',
    requestOrgIntro:
      "Les nouvelles organisations doivent être approuvées par un gestionnaire avant d'être activées. Une fois approuvée, vous pourrez inviter des membres et partager des projets.",
    name: 'Nom',
    orgNameHint:
      "Il s'agit du nom public de votre organisation. Le modifier après l'approbation nécessite un examen.",
    contactEmail: 'Email de contact',
    website: 'Site web',
    description: 'Description',
    submitRequest: 'Envoyer la demande',
    orgRequestSubmitted:
      "Votre demande d'organisation a été envoyée et est en attente d'approbation.",
    noOrganizations:
      "Vous ne faites partie d'aucune organisation pour l'instant.",
    pendingInvitations: 'Invitations en attente',
    invitedToJoin: 'Vous avez été invité à rejoindre en tant que',
    accept: 'Accepter',
    decline: 'Refuser',
    inviteDeclined: 'Invitation refusée.',
    declineInviteTitle: 'Refuser cette invitation ?',
    declineInviteConfirm:
      'Vous ne rejoindrez pas cette organisation. Un gestionnaire devra vous inviter à nouveau.',
    teams: 'Équipes',
    teamsSubtitle: 'Équipes informelles dont vous faites partie',
    createTeam: 'Créer une équipe',
    createTeamTitle: 'Créer une nouvelle équipe',
    teamCreated: 'Équipe créée.',
    memberIdsLabel: 'IDs des membres (facultatif)',
    memberIdsHint: "IDs d'utilisateur Hanko séparés par des virgules",
    noTeams: "Vous ne faites partie d'aucune équipe pour l'instant.",
    create: 'Créer',
    generalTab: 'Général',
    membersTab: 'Membres',
    changeName: 'Changer le nom',
    nameChangePending: "Changement de nom en attente d'approbation",
    nameChangeNeedsApproval:
      "Un administrateur doit approuver le nouveau nom. D'ici là, votre organisation conserve son nom actuel.",
    avatarLabel: 'Avatar',
    bannerLabel: 'Bannière',
    changeBanner: 'Changer la bannière',
    changeAvatar: "Changer l'avatar",
    generalSaved: 'Modifications enregistrées.',
    publicGroup: 'Public',
    orgDraftLabel: 'Brouillon (privée)',
    orgDraftHint:
      "Seuls les membres peuvent voir cette organisation. Elle n'apparaît pas dans Portal.",
    orgPublicHint: 'Cette organisation est publique dans Portal.',
    orgPublicHintPending: 'Elle sera publique une fois approuvée.',
    orgVisibility: 'Visibilité',
    orgVisibilityPublic: 'Publique',
    orgVisibilityPrivate: 'Privée',
    viewOrgPublicProfile: 'Voir le profil public',
    orgLocaleBase: 'Base',
    orgLocaleEmpty: 'Vide',
    orgLocaleUnsaved: 'Modifications non enregistrées',
    orgTagline: 'Slogan',
    orgTaglineCounter: '{count}/{max}',
    orgVideo: 'Vidéo',
    orgVideoHint: 'Lien YouTube',
    orgVideoInvalid: 'Doit être un lien vers une vidéo YouTube',
    orgBaseShownWhen: "Affiché quand il n'y a pas de traduction",
    orgNoTranslationsYet:
      "Ajoutez d'autres langues pour que les visiteurs lisent votre profil dans la leur.",
    orgStartWithEnglish:
      "Commencez par l'anglais : c'est ce que voient les visiteurs quand votre profil n'est pas disponible dans leur langue.",
    orgPortalLanguages: 'Langues de Portal',
    orgAllLanguages: 'Toutes les langues',
    markdownWrite: 'Écrire',
    markdownPreview: 'Aperçu',
    markdownHint:
      'Markdown pris en charge : **gras**, *italique*, listes et [liens](https://…).',
    orgPublicProfileTab: 'Profil public',
    orgLocaleComplete: 'Complète',
    orgLocalePartial: 'Partielle',
    orgAddLanguage: 'Ajouter une langue',
    orgRemoveTranslation: 'Supprimer la traduction',
    orgRemoveTranslationTitle: 'Supprimer la traduction ({language}) ?',
    orgRemoveTranslationConfirm:
      "Les visiteurs verront la version de base ({base}). Cela s'applique à l'enregistrement.",
    orgRemoveTranslationBtn: 'Supprimer',
    orgViewInPortal: 'Voir sur Portal',
    orgRequiredFieldsMissing:
      'Remplissez les champs obligatoires dans la langue de base.',
    deleteGroupBtn: 'Supprimer',
    deleteGroupConfirm: 'Êtes-vous sûr ? Cette action est irréversible.',
    deleteTeamTitle: "Supprimer l'équipe ?",
    deleteOrgTitle: "Supprimer l'organisation ?",
    teamDeleted: 'Équipe supprimée.',
    orgDeleted: 'Organisation supprimée.',
    addMemberByEmail: 'Inviter par email',
    addMemberById: 'Ajouter un membre par ID',
    hankoUserIdLabel: "ID d'utilisateur Hanko",
    inviteBtn: 'Inviter',
    addBtn: 'Ajouter',
    removeMember: 'Retirer',
    leaveGroup: 'Quitter',
    removeMemberConfirm: 'Retirer ce membre ?',
    removeMemberDetail:
      "Il perdra l'accès à ce groupe. Vous pourrez l'ajouter à nouveau plus tard.",
    leaveGroupConfirm: 'Quitter ce groupe ?',
    leaveGroupDetail:
      "Vous perdrez l'accès à ce groupe. Un propriétaire ou un gestionnaire devra vous ajouter à nouveau.",
    transferOwnershipConfirm: 'Transférer la propriété à ce membre ?',
    transferOwnershipDetail:
      'Il deviendra propriétaire de ce groupe et vous deviendrez gestionnaire.',
    transferOwnershipBtn: 'Transférer la propriété',
    memberSince: 'Membre depuis',
    noMembers: "Aucun membre pour l'instant.",
    sentInvitations: 'Invitations envoyées',
    cancelInvite: 'Annuler',
    cancelInviteConfirm: 'Annuler cette invitation ?',
    previous: 'Précédent',
    next: 'Suivant',
    roleOwner: 'Propriétaire',
    roleManager: 'Gestionnaire',
    roleMember: 'Membre',
    statusPending: 'En attente',
    statusPendingNameApproval: "Nom en attente d'approbation",
    statusApproved: 'Approuvée',
    statusActive: 'Active',
    statusRejected: 'Rejetée',
    acceptingInvite: "Acceptation de l'invitation...",
    inviteAccepted: 'Invitation acceptée !',
    inviteFailed: "Impossible d'accepter l'invitation.",
    goToGroup: 'Aller aux organisations',
    noInviteToken: "Aucun jeton d'invitation fourni.",
    adminUsersTab: 'Utilisateurs',
    adminOrganizationsTab: 'Organisations',
    makeAccountManager: 'Nommer gestionnaire de comptes',
    removeAccountManager: 'Retirer gestionnaire de comptes',
    approveBtn: 'Approuver',
    rejectBtn: 'Rejeter',
    approveNameBtn: 'Approuver le nom',
    rejectNameBtn: 'Rejeter le nom',
    orgsToApproveNoAccess:
      "Vous n'avez pas la permission d'examiner les demandes d'organisation.",
    noPendingOrgs: "Aucune organisation en attente d'approbation.",
    review: 'Examiner',
    close: 'Fermer',
    rejectReason: 'Motif du rejet',
    rejectReasonHint: 'Facultatif — partagé avec le demandeur',
    requestedOn: 'Demandée le',
    requestedBy: 'Demandée par',
    currentName: 'Nom actuel',
    proposedName: 'Nom proposé',
    orgApproved: 'Organisation approuvée.',
    orgRejected: 'Organisation rejetée.',
    orgNameApproved: 'Changement de nom approuvé.',
    orgNameRejected: 'Changement de nom rejeté.',
    searchOrganizationsLabel: 'Rechercher des organisations',
    searchOrganizationsPlaceholder: 'Rechercher des organisations par nom',
    noManagedOrganizations: "Il n'y a encore aucune organisation.",
    verified: 'Fournisseur vérifié',
    verifyOrgBtn: 'Vérifier le fournisseur',
    unverifyOrgBtn: 'Retirer la vérification de fournisseur',
    verifyOrgConfirmTitle: 'Vérifier le fournisseur ?',
    verifyOrgConfirmMessage: '{name} apparaîtra comme fournisseur vérifié par HOT, et ses propriétaires et gestionnaires seront notifiés.',
    unverifyOrgConfirmTitle: 'Retirer la vérification de fournisseur ?',
    unverifyOrgConfirmMessage: "{name} n'apparaîtra plus comme fournisseur vérifié par HOT, et ses propriétaires et gestionnaires seront notifiés.",
    orgVerifiedToast: 'Fournisseur vérifié.',
    orgUnverifiedToast: 'Vérification de fournisseur retirée.',
    orgFilterAll: 'Toutes',
    orgFilterNeedsReview: 'À examiner',
    orgFilterApproved: 'Approuvées',
    orgFilterRejected: 'Rejetées',
    orgFilterVerified: 'Fournisseur vérifié',
    orgStatusFilterLabel: 'Statut',
    verificationFilterLabel: 'Fournisseur',
    verificationFilterAny: 'Toutes',
    resultsCount: '{count} résultats',
    clearFilters: 'Effacer les filtres',
    noFilterResults: 'Rien ne correspond à votre recherche et à vos filtres.',
    moreActions: "Plus d'actions",
    openOrganization: "Ouvrir l'organisation",
    editOrgDetails: 'Modifier les détails',
    reviewOrganization: "Examiner l'organisation",
    reviewOrgNotFound: "Cette organisation n'existe pas ou a été renommée.",
    reviewOrgNothingToReview:
      "Cette organisation n'a rien en attente d'examen.",
    verifiedUsers: 'Fournisseurs vérifiés',
    verifiedUsersNoAccess: "Vous n'avez pas l'autorisation de gérer les fournisseurs vérifiés.",
    verifyUserBtn: 'Vérifier le fournisseur',
    verifyUserTitle: 'Vérifier un fournisseur',
    verifyUserConfirmTitle: 'Vérifier le fournisseur ?',
    verifyUserConfirmMessage: '{name} apparaîtra comme fournisseur vérifié par HOT, et une notification lui sera envoyée.',
    verifyUserIntro: "Saisissez l'e-mail d'un compte HOT existant.",
    addVerifiedUserLabel: 'E-mail',
    addVerifiedUserBtn: 'Vérifier',
    verifiedUserNotFound: "Aucun compte HOT n'existe avec cet e-mail.",
    verifiedUserAlreadyVerified: 'Cet utilisateur est déjà un fournisseur vérifié.',
    verifiedUserAdded: 'Fournisseur vérifié.',
    searchVerifiedUsersLabel: 'Rechercher des fournisseurs vérifiés',
    searchVerifiedUsersPlaceholder: 'Rechercher par nom ou e-mail',
    verifiedByLabel: 'Vérifié par',
    noVerifiedUsers: "Il n'y a pas encore de fournisseurs vérifiés.",
    removeVerifiedUserBtn: 'Retirer la vérification de fournisseur',
    removeVerifiedUserConfirmTitle: 'Retirer la vérification de fournisseur ?',
    removeVerifiedUserConfirmMessage: "{name} n'apparaîtra plus comme fournisseur vérifié par HOT, et une notification lui sera envoyée.",
    verifiedUserRemoved: 'Vérification de fournisseur retirée.',
    linkTitle: 'Récupérez vos cours',
    linkNoCoursesFor: 'Aucun cours trouvé avec cette adresse :',
    linkNoCoursesGeneric: 'Aucun cours trouvé pour votre compte.',
    linkAskOtherEmail: 'Saisissez l\'adresse avec laquelle vous vous connectiez. Si vous utilisiez Google, c\'est votre adresse Gmail.',
    linkOtherEmailPlaceholder: 'votre-autre-email@exemple.com',
    linkFindMyProgress: 'Retrouver mes cours',
    linkSearching: 'Recherche...',
    linkOnlyOnce: 'Nous ne le demandons qu\'une seule fois.',
    linkHelp: 'Des questions ou un problème ?',
    linkHelpLink: 'Envoyez-nous une demande',
    linkProfileTitle: 'Profil d\'apprenant',
    linkProfileIntro: 'Ces informations nous aident à créer des formations plus inclusives.',
    linkProfileSelect: 'Sélectionnez...',
    linkProfileSubmit: 'Continuer vers les cours',
    linkProfileCreating: 'Création de votre compte...',
    linkProfileInvalid: 'Certaines réponses ne sont pas valides. Vérifiez-les et réessayez.',
    linkCodeTitle: 'Confirmez que l\'adresse est la vôtre',
    linkVerify: 'Vérifier et récupérer',
    linkVerifying: 'Vérification...',
    linkUseAnotherEmail: 'Utiliser une autre adresse',
    linkResendCode: 'Renvoyer le code',
    linkDoneTitle: 'C\'est fait, vos cours sont là',
    linkDoneCourses: 'Nous avons trouvé {count} cours avec cette adresse.',
    linkDoneGeneric: 'Votre compte est lié.',
    linkEmailAlreadyYours: 'Cette adresse est déjà sur votre compte et vérifiée.',
    linkEmailTaken: 'Une adresse ne peut appartenir qu\'à un seul compte HOT. Connectez-vous avec celui-là et vos cours vous y attendent.',
    linkEmailTakenTitle: '{email} a déjà un compte HOT',
    linkSignInWithThatAccount: 'Se connecter avec ce compte',
    linkCodeSendFailed: 'Nous n\'avons pas pu envoyer le code. Vérifiez l\'adresse et réessayez.',
    linkCodeWrong: 'Ce code est incorrect ou a expiré.',
    linkNoCoursesForEmail: 'Nous avons vérifié cette adresse, mais aucun cours n\'y est associé.',
    linkFailed: 'Une erreur s\'est produite. Veuillez réessayer.',
    linkStepOf: 'Étape {n} sur 2',
    linkEmailLabel: 'L\'adresse utilisée pour vos cours',
    linkWhyCode: 'Nous le demandons pour confirmer que l\'adresse est bien la vôtre avant de transférer vos cours.',
    linkCodeLabel: 'Code à 6 chiffres',
    linkSentCodeTo: 'Nous avons envoyé un code à 6 chiffres à',
    linkGoToCourses: 'Voir mes cours',
    linkDoneFrom: 'Désormais, connectez-vous au Learning Center avec votre compte HOT.',
    linkChooseTitle: 'Avez-vous déjà suivi des cours ici ?',
    linkChooseIntro: 'Aucun cours n\'est associé à l\'adresse utilisée pour vous connecter :',
    linkYesOtherEmail: 'Avec mon adresse e-mail ou avec Google',
    linkNoImNew: 'Non, je suis nouveau',
    linkWithLinkedIn: 'Avec LinkedIn',
    linkChooseHow: 'Si oui, choisissez comment vous vous connectiez au Learning Center :',
    linkTooManyChecks: 'Trop de tentatives. Veuillez réessayer dans une heure.',
    linkLinkedInNotFound: 'Votre adresse LinkedIn n\'a aucun cours ici. Essayez une autre adresse.',
    linkLinkedInUnverified: 'LinkedIn n\'a pas confirmé votre adresse. Essayez une autre adresse.',
    linkLinkedInFailed: 'Impossible de vérifier avec LinkedIn. Veuillez réessayer.',
  },
  pt: {
    welcomeTo: "Bem-vindo ao HOT's",
    didYouHaveAccount: 'Você já tem uma conta?',
    ifPreviouslyUsed: 'Se você já fez login',
    recoverData: 'antes, você pode recuperar seus dados.',
    yesRecoverAccount: 'Recuperar minha conta existente',
    continue: 'Continuar',
    connectOsmAccount: 'Conecte sua conta OpenStreetMap',
    connectSameOsm:
      'Conecte-se com a mesma conta OSM que você usou antes para recuperar seu',
    goBack: '← Voltar',
    cancelOnboarding: 'Cancelar',
    settingUpAccount: 'Configurando sua conta...',
    osmRequiredToMap:
      'Para mapear, você precisa conectar sua conta do OpenStreetMap. Suas edições são salvas no OpenStreetMap em seu nome.',
    osmSameAccountKeepsHistory:
      'Se você já o usava, conecte a mesma conta para manter seus projetos e seu histórico.',
    osmReconnectTitle: 'Reconecte sua conta do OpenStreetMap',
    osmReconnectText:
      'A autorização da sua conta do OpenStreetMap não é mais válida. Conecte-a novamente para continuar mapeando.',
    connectWithOsm: 'Conectar com o OpenStreetMap',
    notNowBackTo: 'Agora não, voltar para',
    loggedInAs: 'Sessão iniciada como',
    useAnotherAccount: 'Usar outra conta',
    accessAllTools: 'Acesse todas as ferramentas e serviços HOT',
    myProfile: 'Meu Perfil',
    back: 'Voltar',
    profileInformation: 'Informações da conta',
    pictureUrl: 'URL da imagem',
    firstName: 'Nome',
    lastName: 'Sobrenome',
    email: 'E-mail',
    emailManagedBy: 'O e-mail é gerenciado pelo seu provedor de login',
    language: 'Idioma',
    connectedToOsm: 'Conectado ao OpenStreetMap',
    saveChanges: 'Salvar Alterações',
    saving: 'Salvando...',
    logOut: 'Sair',
    security: 'Segurança',
    managePasswordPasskeys: 'Gerencie sua senha, passkeys e sessões ativas.',
    dangerZone: 'Zona de Perigo',
    deleteAccountWarning:
      'Excluir permanentemente sua conta e todos os dados associados.',
    deleteAccount: 'Excluir Conta',
    deleteConfirm:
      'Tem certeza de que deseja excluir sua conta? Esta ação não pode ser desfeita.',
    deleteComingSoon: 'A exclusão de conta estará disponível em breve.',
    accountCreated: 'Conta criada',
    accountDeleted: 'Sua conta foi excluída com sucesso.',
    profileUpdated: 'Conta atualizada com sucesso',
    publicProfileTitle: 'Perfil público',
    publicProfileDescription:
      'Mostre quem você é para a comunidade HOT. Seu perfil público exibe seu nome e seu trabalho nas ferramentas da HOT.',
    createPublicProfile: 'Criar perfil público',
    slugLabel: 'URL do perfil',
    slugUrlPreview: 'Seu perfil ficará em {url}',
    publicProfileSubmit: 'Criar perfil público',
    publicProfileCreating: 'Criando...',
    viewEditPublicProfile: 'Ver / editar meu perfil público',
    redirectingToPortal: 'Redirecionando para o Portal…',
    slugTaken: 'Essa URL já está em uso, tente: {suggestion}',
    useSuggestedSlug: 'Usar esta',
    publicProfileValidationError:
      'Nome, sobrenome e URL do perfil são obrigatórios.',
    publicProfileCooldown:
      'Você mudou a URL do seu perfil recentemente. Tente mais tarde.',
    publicProfileError: 'Não foi possível criar seu perfil público',
    editUrl: 'Editar URL',
    slugCooldownUntil: 'Você poderá mudar a URL do seu perfil de novo em {date}.',
    slugChangeBreaksLinks:
      'Mudar a URL quebra todos os links para o seu endereço anterior: não fazemos redirecionamento.',
    slugUpdated: 'URL do perfil atualizada',
    slugUpdateError: 'Não foi possível atualizar a URL do seu perfil',
    unpublishProfile: 'Despublicar perfil',
    unpublishConfirmTitle: 'Despublicar seu perfil público?',
    unpublishConfirmBody:
      'Sua página pública deixa de ficar disponível para qualquer pessoa. Sua URL continua reservada, então você pode publicar de novo quando quiser.',
    unpublish: 'Despublicar',
    unpublishError: 'Não foi possível despublicar seu perfil',
    developerSettings: 'Configurações de Desenvolvedor',
    apiAccessTokens: 'Tokens de acesso API',
    apiTokenWarning:
      'Mantenha estes tokens seguros. Qualquer pessoa com um token pode acessar sua conta no aplicativo correspondente.',
    generateToken: 'Gerar Token',
    regenerateToken: 'Regenerar',
    revokeToken: 'Revogar',
    tokenCreatedOn: 'Criado em',
    tokenLastUsed: 'Último uso',
    tokenNeverUsed: 'Nunca usado',
    tokenShownOnce: 'Este token não será mostrado novamente. Copie-o agora.',
    tokenCopied: 'Token copiado!',
    copyToken: 'Copiar Token',
    iSavedIt: 'Já salvei',
    regenerateConfirm:
      'Isso invalidará o token anterior imediatamente. Continuar?',
    revokeConfirm: 'Isso revogará permanentemente este token. Continuar?',
    noTokensYet: 'Nenhum token gerado ainda.',
    dataDeletionPanelTitle: 'Solicitar exclusão de dados',
    dataDeletionTitle: 'Dados nos apps HOT',
    dataDeletionDescription:
      'Solicite a remoção permanente dos seus dados pessoais de todo o HOT Tech Suite. Para mais informações sobre como tratamos seus dados, consulte nossa',
    dataDeletionPrivacyPolicy: 'Política de Privacidade',
    dataDeletionRequestButton: 'Solicitar exclusão',
    dataDeletionConfirmTitle: 'Solicitar exclusão de dados',
    dataDeletionAckEmail:
      'Entendo que um email será enviado aos administradores do HOT pedindo que removam meus dados de todos os apps HOT.',
    dataDeletionAckContact:
      'Entendo que eles podem entrar em contato comigo para coordenar minha solicitação.',
    dataDeletionAckIrreversible: 'Entendo que esta ação é irreversível',
    dataDeletionConfirmButton: 'Enviar solicitação',
    dataDeletionSubmitting: 'Enviando...',
    dataDeletionSent:
      'Sua solicitação foi enviada. Os administradores do HOT entrarão em contato se necessário.',
    dataDeletionError:
      'Não foi possível enviar a solicitação. Por favor tente novamente.',
    cancel: 'Cancelar',
    login: 'Login',
    no_existing_osm_account:
      "Nenhuma conta existente encontrada para o seu usuário OSM. Por favor selecione 'Continuar' para criar uma nova conta.",
    hotAccount: 'Conta HOT',
    navProfile: 'Conta',
    navOrganizations: 'Organizações',
    navTeams: 'Equipes',
    navUsers: 'Usuários',
    navAdmin: 'Admin',
    navOrgsToApprove: 'Gerenciar organizações',
    navVerifiedUsers: 'Gerenciar marketplace',
    navNotifications: 'Notificações',
    notifications: 'Notificações',
    noNotifications: 'Você não tem notificações.',
    markRead: 'Marcar como lida',
    markAllRead: 'Marcar todas como lidas',
    notifOrgApproved: 'Sua organização {name} foi aprovada.',
    notifOrgRejected: 'Sua organização {name} não foi aprovada.',
    notifOrgNameApproved: 'Sua alteração de nome para {name} foi aprovada.',
    notifOrgNameRejected: 'Sua alteração de nome para {name} não foi aprovada.',
    notifOrgEdited: 'Sua organização {name} foi editada por um gestor.',
    notifOrgDeleted: 'Sua organização {name} foi excluída por um gestor.',
    notifTeamMemberJoined: 'Você foi adicionado à equipe {name}.',
    notifTeamMemberLeft: '{member} saiu da equipe {team}.',
    notifMemberLeft: '{member} saiu de {name}.',
    notifMemberRemoved: 'Você foi removido de {name}.',
    notifOrgInviteAccepted: '{member} aceitou o convite para entrar em {name}.',
    notifOrgInviteDeclined: '{member} recusou o convite para entrar em {name}.',
    notifInviteAcceptedSelf: 'Você entrou em {name}.',
    notifInviteDeclinedSelf: 'Você recusou o convite para {name}.',
    notifUserVerified: 'Você agora é um fornecedor verificado pela HOT.',
    notifUserUnverified: 'Você não é mais um fornecedor verificado pela HOT.',
    notifOrgVerified: '{name} agora é um fornecedor verificado pela HOT.',
    notifOrgUnverified: '{name} não é mais um fornecedor verificado pela HOT.',
    aMember: 'Um membro',
    organizations: 'Organizações',
    organizationsSubtitle: 'Organizações oficiais às quais você pertence',
    requestOrganization: 'Solicitar organização',
    requestOrgTitle: 'Solicitar uma nova organização',
    requestOrgIntro:
      'Novas organizações precisam da aprovação de um gestor antes de serem ativadas. Após a aprovação, você poderá convidar membros da equipe e compartilhar projetos.',
    name: 'Nome',
    orgNameHint:
      'Este é o nome público da sua organização. Alterá-lo após a aprovação exige uma revisão.',
    contactEmail: 'E-mail de contato',
    website: 'Site',
    description: 'Descrição',
    submitRequest: 'Enviar solicitação',
    orgRequestSubmitted:
      'Sua solicitação de organização foi enviada e está pendente de aprovação.',
    noOrganizations: 'Você ainda não pertence a nenhuma organização.',
    pendingInvitations: 'Convites pendentes',
    invitedToJoin: 'Você foi convidado para entrar como',
    accept: 'Aceitar',
    decline: 'Recusar',
    inviteDeclined: 'Convite recusado.',
    declineInviteTitle: 'Recusar este convite?',
    declineInviteConfirm:
      'Você não entrará nesta organização. Um gerente terá que convidá-lo novamente.',
    teams: 'Equipes',
    teamsSubtitle: 'Equipes informais às quais você pertence',
    createTeam: 'Criar equipe',
    createTeamTitle: 'Criar uma nova equipe',
    teamCreated: 'Equipe criada.',
    memberIdsLabel: 'IDs de membros (opcional)',
    memberIdsHint: 'IDs de usuário Hanko separados por vírgulas',
    noTeams: 'Você ainda não pertence a nenhuma equipe.',
    create: 'Criar',
    generalTab: 'Geral',
    membersTab: 'Membros',
    changeName: 'Alterar nome',
    nameChangePending: 'Alteração de nome pendente de aprovação',
    nameChangeNeedsApproval:
      'Um administrador precisa aprovar o novo nome. Até lá, sua organização mantém o nome atual.',
    avatarLabel: 'Avatar',
    bannerLabel: 'Banner',
    changeBanner: 'Alterar banner',
    changeAvatar: 'Alterar avatar',
    generalSaved: 'Alterações salvas.',
    publicGroup: 'Público',
    orgDraftLabel: 'Rascunho (privada)',
    orgDraftHint:
      'Só os membros podem ver esta organização. Ela não aparece no Portal.',
    orgPublicHint: 'Esta organização é pública no Portal.',
    orgPublicHintPending: 'Ela será pública quando for aprovada.',
    orgVisibility: 'Visibilidade',
    orgVisibilityPublic: 'Pública',
    orgVisibilityPrivate: 'Privada',
    viewOrgPublicProfile: 'Ver perfil público',
    orgLocaleBase: 'Base',
    orgLocaleEmpty: 'Vazia',
    orgLocaleUnsaved: 'Alterações não salvas',
    orgTagline: 'Slogan',
    orgTaglineCounter: '{count}/{max}',
    orgVideo: 'Vídeo',
    orgVideoHint: 'Link do YouTube',
    orgVideoInvalid: 'Deve ser um link para um vídeo do YouTube',
    orgBaseShownWhen: 'Exibido quando não há tradução',
    orgNoTranslationsYet:
      'Adicione mais idiomas para que os visitantes leiam seu perfil no idioma deles.',
    orgStartWithEnglish:
      'Comece pelo inglês: é o que os visitantes veem quando seu perfil não está disponível no idioma deles.',
    orgPortalLanguages: 'Idiomas do Portal',
    orgAllLanguages: 'Todos os idiomas',
    markdownWrite: 'Escrever',
    markdownPreview: 'Pré-visualizar',
    markdownHint:
      'Markdown compatível: **negrito**, *itálico*, listas e [links](https://…).',
    orgPublicProfileTab: 'Perfil público',
    orgLocaleComplete: 'Completa',
    orgLocalePartial: 'Parcial',
    orgAddLanguage: 'Adicionar idioma',
    orgRemoveTranslation: 'Remover tradução',
    orgRemoveTranslationTitle: 'Remover a tradução ({language})?',
    orgRemoveTranslationConfirm:
      'Os visitantes verão a versão base ({base}). Isso é aplicado ao salvar.',
    orgRemoveTranslationBtn: 'Remover',
    orgViewInPortal: 'Ver no Portal',
    orgRequiredFieldsMissing: 'Preencha os campos obrigatórios no idioma base.',
    deleteGroupBtn: 'Excluir',
    deleteGroupConfirm: 'Tem certeza? Isso não pode ser desfeito.',
    deleteTeamTitle: 'Excluir equipe?',
    deleteOrgTitle: 'Excluir organização?',
    teamDeleted: 'Equipe excluída.',
    orgDeleted: 'Organização excluída.',
    addMemberByEmail: 'Convidar por e-mail',
    addMemberById: 'Adicionar membro por ID',
    hankoUserIdLabel: 'ID de usuário Hanko',
    inviteBtn: 'Convidar',
    addBtn: 'Adicionar',
    removeMember: 'Remover',
    leaveGroup: 'Sair',
    removeMemberConfirm: 'Remover este membro?',
    removeMemberDetail:
      'Ele perderá o acesso a este grupo. Você pode adicioná-lo novamente mais tarde.',
    leaveGroupConfirm: 'Sair deste grupo?',
    leaveGroupDetail:
      'Você perderá o acesso a este grupo. Um proprietário ou gerente terá que adicioná-lo novamente.',
    transferOwnershipConfirm: 'Transferir a propriedade para este membro?',
    transferOwnershipDetail:
      'Ele se tornará o proprietário deste grupo e você se tornará gerente.',
    transferOwnershipBtn: 'Transferir a propriedade',
    memberSince: 'Membro desde',
    noMembers: 'Ainda não há membros.',
    sentInvitations: 'Convites enviados',
    cancelInvite: 'Cancelar',
    cancelInviteConfirm: 'Cancelar este convite?',
    previous: 'Anterior',
    next: 'Próximo',
    roleOwner: 'Proprietário',
    roleManager: 'Gerente',
    roleMember: 'Membro',
    statusPending: 'Pendente',
    statusPendingNameApproval: 'Nome pendente de aprovação',
    statusApproved: 'Aprovada',
    statusActive: 'Ativa',
    statusRejected: 'Rejeitada',
    acceptingInvite: 'Aceitando convite...',
    inviteAccepted: 'Convite aceito!',
    inviteFailed: 'Não foi possível aceitar o convite.',
    goToGroup: 'Ir para organizações',
    noInviteToken: 'Nenhum token de convite fornecido.',
    adminUsersTab: 'Usuários',
    adminOrganizationsTab: 'Organizações',
    makeAccountManager: 'Tornar gerente de contas',
    removeAccountManager: 'Remover gerente de contas',
    approveBtn: 'Aprovar',
    rejectBtn: 'Rejeitar',
    approveNameBtn: 'Aprovar nome',
    rejectNameBtn: 'Rejeitar nome',
    orgsToApproveNoAccess:
      'Você não tem permissão para revisar solicitações de organizações.',
    noPendingOrgs: 'Nenhuma organização aguardando aprovação.',
    review: 'Revisar',
    close: 'Fechar',
    rejectReason: 'Motivo da rejeição',
    rejectReasonHint: 'Opcional — compartilhado com quem solicitou',
    requestedOn: 'Solicitada em',
    requestedBy: 'Solicitada por',
    currentName: 'Nome atual',
    proposedName: 'Nome proposto',
    orgApproved: 'Organização aprovada.',
    orgRejected: 'Organização rejeitada.',
    orgNameApproved: 'Alteração de nome aprovada.',
    orgNameRejected: 'Alteração de nome rejeitada.',
    searchOrganizationsLabel: 'Buscar organizações',
    searchOrganizationsPlaceholder: 'Buscar organizações por nome',
    noManagedOrganizations: 'Ainda não há organizações.',
    verified: 'Fornecedor verificado',
    verifyOrgBtn: 'Verificar fornecedor',
    unverifyOrgBtn: 'Remover verificação de fornecedor',
    verifyOrgConfirmTitle: 'Verificar fornecedor?',
    verifyOrgConfirmMessage: '{name} aparecerá como fornecedor verificado pela HOT, e seus proprietários e gerentes serão notificados.',
    unverifyOrgConfirmTitle: 'Remover verificação de fornecedor?',
    unverifyOrgConfirmMessage: '{name} deixará de aparecer como fornecedor verificado pela HOT, e seus proprietários e gerentes serão notificados.',
    orgVerifiedToast: 'Fornecedor verificado.',
    orgUnverifiedToast: 'Verificação de fornecedor removida.',
    orgFilterAll: 'Todas',
    orgFilterNeedsReview: 'Para revisar',
    orgFilterApproved: 'Aprovadas',
    orgFilterRejected: 'Rejeitadas',
    orgFilterVerified: 'Fornecedor verificado',
    orgStatusFilterLabel: 'Status',
    verificationFilterLabel: 'Fornecedor',
    verificationFilterAny: 'Qualquer',
    resultsCount: '{count} resultados',
    clearFilters: 'Limpar filtros',
    noFilterResults: 'Nada corresponde à sua busca e filtros.',
    moreActions: 'Mais ações',
    openOrganization: 'Abrir organização',
    editOrgDetails: 'Editar detalhes',
    reviewOrganization: 'Revisar organização',
    reviewOrgNotFound: 'Esta organização não existe ou foi renomeada.',
    reviewOrgNothingToReview:
      'Esta organização não tem nada aguardando revisão.',
    verifiedUsers: 'Fornecedores verificados',
    verifiedUsersNoAccess: 'Você não tem permissão para gerenciar fornecedores verificados.',
    verifyUserBtn: 'Verificar fornecedor',
    verifyUserTitle: 'Verificar um fornecedor',
    verifyUserConfirmTitle: 'Verificar fornecedor?',
    verifyUserConfirmMessage: '{name} aparecerá como fornecedor verificado pela HOT e receberá uma notificação.',
    verifyUserIntro: 'Informe o e-mail de uma conta HOT existente.',
    addVerifiedUserLabel: 'E-mail',
    addVerifiedUserBtn: 'Verificar',
    verifiedUserNotFound: 'Não existe uma conta HOT com esse e-mail.',
    verifiedUserAlreadyVerified: 'Este usuário já é um fornecedor verificado.',
    verifiedUserAdded: 'Fornecedor verificado.',
    searchVerifiedUsersLabel: 'Buscar fornecedores verificados',
    searchVerifiedUsersPlaceholder: 'Buscar por nome ou e-mail',
    verifiedByLabel: 'Verificado por',
    noVerifiedUsers: 'Ainda não há fornecedores verificados.',
    removeVerifiedUserBtn: 'Remover verificação de fornecedor',
    removeVerifiedUserConfirmTitle: 'Remover verificação de fornecedor?',
    removeVerifiedUserConfirmMessage: '{name} deixará de aparecer como fornecedor verificado pela HOT e receberá uma notificação.',
    verifiedUserRemoved: 'Verificação de fornecedor removida.',
    linkTitle: 'Recupere seus cursos',
    linkNoCoursesFor: 'Não encontramos cursos com este e-mail:',
    linkNoCoursesGeneric: 'Não encontramos cursos associados à sua conta.',
    linkAskOtherEmail: 'Escreva o e-mail com que você entrava. Se usava o Google, é o seu endereço do Gmail.',
    linkOtherEmailPlaceholder: 'seu-outro-email@exemplo.com',
    linkFindMyProgress: 'Procurar meus cursos',
    linkSearching: 'Procurando...',
    linkOnlyOnce: 'Perguntamos isso apenas uma vez.',
    linkHelp: 'Dúvidas ou problemas?',
    linkHelpLink: 'Envie-nos uma solicitação',
    linkProfileTitle: 'Perfil de estudante',
    linkProfileIntro: 'Essas informações nos ajudam a criar opções de aprendizagem mais inclusivas.',
    linkProfileSelect: 'Selecione...',
    linkProfileSubmit: 'Continuar para os cursos',
    linkProfileCreating: 'Criando sua conta...',
    linkProfileInvalid: 'Algumas respostas não são válidas. Revise-as e tente novamente.',
    linkCodeTitle: 'Confirme que o e-mail é seu',
    linkVerify: 'Verificar e recuperar',
    linkVerifying: 'Verificando...',
    linkUseAnotherEmail: 'Usar outro e-mail',
    linkResendCode: 'Reenviar o código',
    linkDoneTitle: 'Pronto, seus cursos voltaram',
    linkDoneCourses: 'Encontramos {count} cursos nesse e-mail.',
    linkDoneGeneric: 'Sua conta foi vinculada.',
    linkEmailAlreadyYours: 'Esse e-mail já está na sua conta e verificado.',
    linkEmailTaken: 'Um e-mail só pode pertencer a uma conta HOT. Entre com essa e seus cursos estarão lá.',
    linkEmailTakenTitle: '{email} já tem uma conta HOT',
    linkSignInWithThatAccount: 'Entrar com essa conta',
    linkCodeSendFailed: 'Não foi possível enviar o código. Confira o endereço e tente de novo.',
    linkCodeWrong: 'O código não está correto ou expirou.',
    linkNoCoursesForEmail: 'Verificamos esse e-mail, mas ele não tem cursos associados.',
    linkFailed: 'Algo deu errado. Tente novamente.',
    linkStepOf: 'Passo {n} de 2',
    linkEmailLabel: 'O e-mail que você usou nos cursos',
    linkWhyCode: 'Pedimos isso para confirmar que o e-mail é seu antes de trazer seus cursos.',
    linkCodeLabel: 'Código de 6 dígitos',
    linkSentCodeTo: 'Enviamos um código de 6 dígitos para',
    linkGoToCourses: 'Ir para meus cursos',
    linkDoneFrom: 'A partir de agora você entra no Learning Center com sua conta HOT.',
    linkChooseTitle: 'Você já fez cursos aqui?',
    linkChooseIntro: 'Não há cursos associados ao e-mail com que você entrou:',
    linkYesOtherEmail: 'Com meu e-mail ou com o Google',
    linkNoImNew: 'Não, sou novo',
    linkWithLinkedIn: 'Com o LinkedIn',
    linkChooseHow: 'Se já fez, escolha como você entrava no Learning Center:',
    linkTooManyChecks: 'Muitas tentativas. Tente novamente em uma hora.',
    linkLinkedInNotFound: 'Seu e-mail do LinkedIn não tem cursos aqui. Tente outro e-mail.',
    linkLinkedInUnverified: 'O LinkedIn não confirmou seu e-mail. Tente outro e-mail.',
    linkLinkedInFailed: 'Não foi possível consultar o LinkedIn. Tente novamente.',
  },
};

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'pt', name: 'Português' },
];
