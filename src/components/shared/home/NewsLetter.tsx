const NewsLetter = () => {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <span className="clc-chip">Newsletter</span>
      <h2 className="text-3xl">Get the latest from Chow Luck Club</h2>
      <p className="text-gray600">New food finds, events, and local stories in your inbox.</p>
      <div id="mc_embed_shell" className="flex justify-center">
        <div
          id="mc_embed_signup"
          style={{
            background: 'transparent',
          }}>
          <form
            action="https://chowluckclub.us13.list-manage.com/subscribe/post?u=f3e41496ce33f06e3a27b23e7&amp;id=c48cf0bdd7&amp;f_id=0022dee2f0"
            method="post"
            id="mc-embedded-subscribe-form"
            name="mc-embedded-subscribe-form"
            className="validate"
            target="_blank">
            <div id="mc_embed_signup_scroll" className="flex flex-col items-center gap-3 sm:flex-row">
              <div className="mc-field-group w-full">
                <input
                  type="email"
                  name="EMAIL"
                  className="w-full rounded-[18.75px] border border-gray300 bg-cream px-5 py-3 focus:border-brand focus:outline-none"
                  placeholder="Enter email address"
                  id="mce-EMAIL"
                />
              </div>
              <div id="mce-responses" className="clear">
                <div className="response" id="mce-error-response" style={{ display: 'none' }}></div>
                <div className="response" id="mce-success-response" style={{ display: 'none' }}></div>
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-5000px',
                }}>
                <input type="text" name="b_f3e41496ce33f06e3a27b23e7_c48cf0bdd7" tabIndex={-1} />
              </div>
              <div className="clear">
                <input
                  type="submit"
                  name="subscribe"
                  id="mc-embedded-subscribe"
                  className="clc-btn cursor-pointer"
                  value="Subscribe"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
