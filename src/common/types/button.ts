import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import type { buttonSizes, buttonVariants } from "../constants/buttonStyles";

type CommonProps = {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  classes?: string;
  children: ReactNode
};

export type ButtonProps = {
  element?: 'button';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & CommonProps;

export type AnchorProps = {
  element: 'a';
  href: string;
  isExternal?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & CommonProps;

export type Props = ButtonProps | AnchorProps;