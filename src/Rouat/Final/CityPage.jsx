/// pages/CityPage.jsx
// pages/CityPage.jsx
// pages/CityPage.jsx
import { useParams, Link } from "react-router-dom";


const cityData = {
  almaty: {
    title: "Алматы",
    description: `
Алматы — Қазақстанның ең ірі қаласы, Іле Алатауының етегінде орналасқан.
Бұл қала еліміздің мәдени, қаржылық және білім ордасы ретінде танымал.

Қалада келесі көрікті жерлер бар:
• 🏔 Медеу — әлемдегі ең биік орналасқан мұз айдыны  
• 🎿 Шымбұлақ — тау шаңғысы курорты  
• 🌄 Көктөбе — панорамалық төбе  
• 🟦 Үлкен Алматы көлі — ғажайып альпілік көл

Алматы — заманауи өмір мен табиғат үйлесім тапқан шаһар.
    `,
    image:
      "https://i.pinimg.com/originals/13/a4/37/13a437f66515e40dc7e182e8239238fa.jpg",
    videos: [
      "https://www.youtube.com/embed/UEsG-R0Jk20", 
    ],
  },

  turkistan: {
    title: "Түркістан",
    description: `
Түркістан – түркі әлемінің рухани астанасы.

Ең әйгілі нысан:
• 🕌 Қожа Ахмет Ясауи кесенесі — XIV ғасырда Әмір Темірдің бұйрығымен салынған,
ЮНЕСКО әлемдік мұралар тізіміне енген.

Сонымен қатар:
• Түркістанда бірнеше тарихи ескерткіштер мен ежелгі қалашықтар бар  
• Жаңа туристік кешендер: Karavansaray, жаңа театр, әуежай

Түркістан – тарих пен болашақтың тоғысқан мекені.
    `,
    image:
      "https://avatars.mds.yandex.net/i?id=8837c116b2677ea7ef483b31cb4209ff0589bed7-4820974-images-thumbs&n=13",
    videos: [
      "https://www.youtube.com/embed/5kO-5pGRpG0",
    ],
  },

  burabay: {
    title: "Бурабай",
    description: `
Бурабай — Қазақстанның табиғи жауһары, "Қазақ Швейцариясы" атанған курорттық аймақ.

Көрнекті орындар:
• 🌊 Бурабай көлі  
• 🪨 Жұмбақтас — таңғажайып тасты мүсін  
• ⛰ Оқжетпес — аңызға толы биік жартасты тау  
• 🌲 Қалың қарағайлы ормандар

Бұл мекен жазда да, қыста да демалуға таптырмас жер.
    `,
    image:
      "https://avatars.mds.yandex.net/i?id=6a90d085431183a93126f9343fe725808e0390d6-16188069-images-thumbs&n=13",
    videos: [
      "https://www.youtube.com/embed//9ndNi17n-wg",
    ],
  },
};

export default function CityPage() {
  const { city } = useParams();
  const data = cityData[city];

  if (!data) {
    return (
      <div className="city-container">
        <h2>Қала табылмады</h2>
      <Link to="/home" className="back-link">
  ← Артқа
</Link>

      </div>
    );
  }

  return (
    <div className="city-container">
     <Link to="/home" className="back-link">
  ← Артқа
</Link>

      <h1 className="city-title">{data.title}</h1>
      <img src={data.image} alt={data.title} className="city-image" />
      <div className="city-description">{data.description}</div>

      {data.videos && data.videos.length > 0 && (
        <div className="video-container">
          {data.videos.map((src, idx) => (
            <iframe
              key={idx}
              width="460"
              height="315"
              src={src}
              title={`${data.title} video ${idx + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ))}
        </div>
      )}
    </div>
  );
}
