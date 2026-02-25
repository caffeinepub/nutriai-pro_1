interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  color: string;
}

export default function TeamMemberCard({ name, role, bio, avatar, color }: TeamMemberCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-neu p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className={`w-20 h-20 rounded-full ${color} flex items-center justify-center text-white font-heading font-bold text-2xl mx-auto mb-4`}>
        {avatar}
      </div>
      <h3 className="font-heading font-bold text-foreground mb-1">{name}</h3>
      <p className="text-sm text-primary font-medium mb-3">{role}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
    </div>
  );
}
