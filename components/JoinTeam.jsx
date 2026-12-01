import TeamScene from "@/components/hero/TeamScene";

// "Working for Beyond Sky" careers section: animated studio scene on the left, pitch on the right.
export default function JoinTeam() {
  return (
    <section className="join-team" id="jobs" aria-labelledby="join-team-eyebrow">
      <div className="join-team__inner">
        <div className="join-team__media">
          <TeamScene />
        </div>

        <div className="join-team__copy">
          <p className="join-team__eyebrow" id="join-team-eyebrow">
            Working for Beyond Sky
          </p>
          <p className="join-team__statement">
            We are always looking for talent. Check out our current open roles and
            come <span className="join-team__highlight">join the team.</span>
          </p>
          <a className="join-team__link" href="mailto:beyondsky@intheblackmedia.com?subject=Joining%20Beyond%20Sky">
            Join us
          </a>
        </div>
      </div>
    </section>
  );
}
