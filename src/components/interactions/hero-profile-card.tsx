
export default function HeroProfileCard() {
  return (
    <a
      href="#about"
      aria-label="Explore my profile and learn more about me"
      className="hero-profile-card group"
    >
      <span className="hero-profile-corner hero-profile-corner--tl" />
      <span className="hero-profile-corner hero-profile-corner--tr" />
      <span className="hero-profile-corner hero-profile-corner--bl" />
      <span className="hero-profile-corner hero-profile-corner--br" />

      <div className="flex items-center justify-between">
        <span className="hero-profile-index">
          01 | PROFILE
        </span>

        <span className="hero-profile-arrow">
          ↗
        </span>
      </div>

      <div className="hero-profile-title">
        <span>CREATIVE</span>
        <span>ENGINEER</span>
      </div>

      <div className="hero-profile-footer">
        <span className="hero-profile-status-dot" />
        <span>DESIGN MEETS TECHNOLOGY</span>
      </div>
    </a>
  );
}
