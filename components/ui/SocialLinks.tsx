import { profile } from "@/content/site";
import { FacebookIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

type SocialLinksProps = {
  ariaLabel: string;
  className?: string;
  labeled?: boolean;
};

const channels = [
  {
    label: "Email",
    detail: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: "GitHub",
    detail: "@nvtank",
    href: profile.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "nvtankk",
    href: profile.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Facebook",
    detail: "Tuan Anh",
    href: profile.facebook,
    icon: FacebookIcon,
    external: true,
  },
] as const;

export function SocialLinks({
  ariaLabel,
  className = "",
  labeled = false,
}: SocialLinksProps) {
  return (
    <div
      className={`social-links${labeled ? " social-links--labeled" : ""}${className ? ` ${className}` : ""}`}
      aria-label={ariaLabel}
      data-reveal
    >
      {channels.map((channel) => {
        const Icon = channel.icon;
        return (
          <a
            key={channel.label}
            href={channel.href}
            aria-label={`${channel.label}: ${channel.detail}`}
            title={`${channel.label}: ${channel.detail}`}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noreferrer" : undefined}
          >
            <Icon />
            {labeled ? (
              <span>
                <strong>{channel.label}</strong>
                <small>{channel.detail}</small>
              </span>
            ) : null}
          </a>
        );
      })}
    </div>
  );
}
