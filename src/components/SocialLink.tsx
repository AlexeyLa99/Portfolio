type SocialLinkProps = {
    label: string;
    href: string;
};

export default function SocialLink({ label, href }: SocialLinkProps) {
    return <a href={href}>{label}</a>;
}