export type UserId = string | number;

export type UserValues = Record<string, string>;

export type User = UserValues & {
  id: UserId;
};

export type FormErrors = Record<string, string>;
