/** A verified user (GET /admin/verified-users, admin or account manager only). */
export interface VerifiedUser {
  hanko_user_id: string;
  name: string | null;
  email: string | null;
  picture_url: string | null;
  public_slug: string | null;
  verified_by_name: string | null;
  verified_at: string;
}

export interface VerifiedUserListResponse {
  items: VerifiedUser[];
  total: number;
  page: number;
  page_size: number;
}
