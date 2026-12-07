import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const InGroup = React.createContext(false);

/** A list of items. Gives each Item the right list roles. */
export function ItemGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <InGroup.Provider value>
      <div role="list" data-slot="dd-item-group" className={cn("grid gap-3", className)} {...props} />
    </InGroup.Provider>
  );
}

const itemVariants = cva("group/item relative flex w-full flex-wrap items-center gap-4 rounded-2xl text-left text-dd-text no-underline transition duration-300 ease-dd-out", {
  variants: {
    variant: {
      default: "",
      outline: "border border-dd-line",
      raised: "bg-dd-bg shadow-dd-raised-sm",
      inset: "bg-dd-bg shadow-dd-inset",
    },
    size: { default: "p-4", sm: "gap-3 px-3.5 py-2.5" },
    interactive: {
      true: "cursor-pointer hover:-translate-y-0.5 hover:shadow-dd-raised active:translate-y-0 active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink",
      false: "",
    },
  },
  defaultVariants: { variant: "default", size: "default", interactive: false },
});

export interface ItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "color">, Omit<VariantProps<typeof itemVariants>, "interactive"> {
  /** Makes the whole item a link. */
  href?: string;
}

export function Item({ variant, size, href, className, ...props }: ItemProps) {
  const inGroup = React.useContext(InGroup);
  const common = {
    "data-slot": "dd-item",
    role: inGroup ? "listitem" : undefined,
    className: cn(itemVariants({ variant, size, interactive: Boolean(href || props.onClick) }), className),
  };
  if (href) {
    // A link cannot also be a list item, so the group item wraps it.
    const a = <a href={href} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} data-slot="dd-item" className={common.className} />;
    return inGroup ? <div role="listitem" className="contents">{a}</div> : a;
  }
  return <div {...common} {...props} />;
}

const mediaVariants = cva("flex shrink-0 items-center justify-center overflow-hidden [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2", {
  variants: {
    variant: {
      default: "",
      icon: "size-11 rounded-xl bg-dd-bg text-dd-accent-ink shadow-dd-raised-sm transition-transform duration-300 ease-dd-spring group-hover/item:scale-110",
      image: "size-14 rounded-xl shadow-dd-raised-sm [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 group-hover/item:[&_img]:scale-110",
    },
  },
  defaultVariants: { variant: "default" },
});

export function ItemMedia({ variant, className, ...props }: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof mediaVariants>) {
  return <div className={cn(mediaVariants({ variant }), className)} {...props} />;
}

export function ItemContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid min-w-0 flex-1 gap-0.5", className)} {...props} />;
}

export function ItemTitle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center gap-2 text-[15px] font-bold leading-snug", className)} {...props} />;
}

export function ItemDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("m-0 text-sm leading-snug text-dd-muted", className)} {...props} />;
}

export function ItemActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex shrink-0 items-center gap-2", className)} {...props} />;
}

export function ItemHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex basis-full items-center justify-between gap-2", className)} {...props} />;
}

export function ItemFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex basis-full items-center justify-between gap-2 text-sm text-dd-muted", className)} {...props} />;
}
