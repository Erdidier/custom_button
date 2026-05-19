import type { FC } from "react";
import type { AnchorProps, ButtonProps, Props } from "../types/button";
import { buttonSizes, buttonVariants } from "../constants/buttonStyles";
import { ContentWrapper } from "./ContentWrapper";

export const Button: FC<Props> = ({ variant = 'primary', size = 'lg', classes, element, children, ...rest }) => {
  const className = `relative max-h-max leading-[0] inline-flex items-center font-semibold text-nowrap transition ${buttonSizes[size]} ${buttonVariants[variant]} ${classes}`;

  if (element === 'a') {
    const { isExternal, ...anchorProps } = rest as AnchorProps;
    return (
      <a
        {...anchorProps}
        className={className}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </a>
    )
  }

  const buttonProps = rest as ButtonProps;
  return (
    <button {...buttonProps} type="button" className={className}>
      <ContentWrapper>
        {children}
      </ContentWrapper>
    </button>
  )
};