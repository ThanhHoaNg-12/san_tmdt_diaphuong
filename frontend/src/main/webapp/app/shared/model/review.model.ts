export interface IReview {
  id?: number;
  role?: string | null;
  review?: string | null;
}

export const defaultValue: Readonly<IReview> = {};
