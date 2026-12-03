import "./photo-scene.css";

export const photoMoments = [
  {
    id: "sc7",
    title: "Ek chhota sa sawaal",
    subtitle: "THE PROMISE",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-12-04-04-17-18-803_com.openai.chatgpt-edit-f1MrsW06sSG8h9xDQMGPx7O4afM2oW.jpg",
    alt: "Prince Muskan ko ring ke saath propose kar raha hai",
    lines: ["Ek chhoti si anguthi, ek khwaab hazaar,", "tere saath sajaana hai apna har kal yaar.", "Jawab jo bhi ho, dil mein rahegi dua,", "teri har muskurahat se roshan ho jahaan."]
  },
  {
    id: "sc7b",
    title: "Mohabbat ka ek lamha",
    subtitle: "THE KISS",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-12-04-04-17-42-648_com.openai.chatgpt-edit-uymwFa7TRFvFL64IOzULH61IU2d2QJ.jpg",
    alt: "Prince aur Muskan ek pyaar bhare kiss mein",
    lines: ["Lab khamosh the, dil ne baat keh di,", "ek nazdeeki ne saari kainaat keh di.", "Us ek lamhe mein yun thehar gaya waqt,", "jaise mohabbat ne apni saugaat de di."]
  },
  {
    id: "sc7c",
    title: "Teri baahon ka sukoon",
    subtitle: "THE EMBRACE",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-12-04-04-18-14-778_com.openai.chatgpt-edit-jOYke40dxm6Dcux3KctBzTD4U2VieL.jpg",
    alt: "Prince aur Muskan ek doosre ko gale lagaye hue",
    lines: ["Jab kabhi dil udaas aur raaste anjaan hon,", "kaash teri baahon mein mere saare jahaan hon.", "Na koi shor ho, na kuch kehne ki zaroorat,", "bas ek pyara sa pal ho, aur tum paas ho."]
  },
  {
    id: "sc8",
    title: "Tum, main aur yeh pal",
    subtitle: "OUR LITTLE WORLD",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-12-04-04-18-29-912_com.openai.chatgpt-edit-3UTsXVH45uLmSdnnfTSGmCsefwzEk4.jpg",
    alt: "Prince aur Muskan ki saath mein muskurati selfie",
    lines: ["Ek tasveer mein simat aayi meri duniya saari,", "teri muskan lage mujhe sabse zyada pyaari.", "Kal ki fikr chhodo, aaj ko yaad bana lein,", "har pal mein likh dein ek kahaani humaari."]
  }
] as const;

type PhotoSceneProps = {
  moment: (typeof photoMoments)[number];
  index: number;
  active: boolean;
  paused: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onTogglePause: () => void;
};

export function PhotoScene({ moment, index, active, paused, onPrevious, onNext, onTogglePause }: PhotoSceneProps) {
  return (
    <section className={`scene photo-scene${active ? " active" : ""}`} id={moment.id} aria-hidden={!active} aria-label={moment.title}>
      <div className="photo-story">
        <div className="photo-story-image reveal-photo">
          <img src={moment.image} alt={moment.alt} className="photo-story-img" />
        </div>
        <div className="photo-story-copy reveal-up d1">
          <p className="photo-story-kicker">{moment.subtitle}</p>
          <h2>{moment.title}</h2>
          <div className="photo-story-rule" aria-hidden="true"><span>·</span></div>
          <div className="photo-story-poem">
            {moment.lines.map(line => <p key={line}>{line}</p>)}
          </div>
          <p className="photo-story-sign">— Sirf tumhare liye, Muskan</p>
          <div className="photo-story-controls" aria-label="Tasveer controls">
            <button type="button" onClick={onPrevious} disabled={index === 0} tabIndex={active ? 0 : -1} aria-label="Pichhli tasveer">←</button>
            <span className="photo-story-count">{index + 1} <span>/</span> {photoMoments.length}</span>
            <button type="button" onClick={onTogglePause} tabIndex={active ? 0 : -1} aria-label={paused ? "Tasveeron ka silsila chalao" : "Tasveeron ka silsila roko"}>{paused ? "Chalao" : "Ruko"}</button>
            <button type="button" onClick={onNext} tabIndex={active ? 0 : -1} aria-label={index === photoMoments.length - 1 ? "Aage badho" : "Agli tasveer"}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
