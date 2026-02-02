import { SITE_CONFIG } from "@/lib/site-config"

export function TeamSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-xl text-textMuted max-w-2xl mx-auto">
            Experienced professionals dedicated to your success
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SITE_CONFIG.team.map((member, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 text-center"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-primary-foreground">
                {member.name.split(" ")[0][0]}
                {member.name.split(" ")[1][0]}
              </div>
              <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
              <p className="text-accent font-semibold mb-4">{member.role}</p>
              <p className="text-textMuted group-hover:text-foreground transition-colors">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
