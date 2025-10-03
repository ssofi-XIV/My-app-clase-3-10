export default function Perfil() {
  return (
    <section className="bodyProfile">
      <header className="banner">
        <img className="banner__banner" src="banner_perfil.jpg" alt="" />
        <picture className="banner__pfp">
          <img
            src="https://pbs.twimg.com/profile_images/1769835941856702464/AgNNCmyy_400x400.jpg"
            alt="img"
          />
        </picture>
      </header>
      <div className="edit-profile">
        <button>Edit profile</button>
      </div>
      <div className="profile-details">
        <h1>SofiOk1</h1>
        <span>@ssofi14</span>
        <p>
          𝐼𝒻, 𝑜𝓃𝑒 𝒹𝒶𝓎, 𝓎𝑜𝓊 𝓂𝒶𝓀𝑒 𝒾𝓉 𝓉𝑜 𝑜𝓊𝓇 𝒻𝒾𝓃𝒶𝓁 𝒹𝑒𝓈𝓉𝒾𝓃𝒶𝓉𝒾𝑜𝓃, 𝓌𝑜𝓊𝓁𝒹 𝓎𝑜𝓊 𝓅𝓁𝑒𝒶𝓈𝑒
          𝓁𝑒𝒶𝓋𝑒 𝒻𝓁𝑜𝓌𝑒𝓇𝓈?
        </p>
        <p className="m-4">vibe/rythm </p>
        <a role="button" className="btn">
          Link
        </a>
        <button type="submit" className="btn">
          Button
        </button>
        <input type="button" value="Alternative Rock" className="btn m-40" />
        <input type="submit" value="Hip hop" className="btn" />
        <input type="radio" aria-label="K-pop" className="btn" />
        <input type="checkbox" aria-label="Pop" className="btn" />
        <input type="reset" value="Soul" className="btn" />
      </div>
    </section>
  );
}
