/* Everything you change lives here.
   To swap a video: replace the files with the same name in videos/ (full, with sound), previews/ (short, silent) and posters/ (cover).
   Without a video, a tile opens the reel in Instagram's own player.
   The "noindex" line in index.html keeps the site out of Google until Alla approves it. */
const DRAFT = false;
const CONTACT = { direct:"https://ig.me/m/isaevaa.al", telegram:"https://t.me/isaevaaalla", instagram:"https://www.instagram.com/isaevaa.al/", email:"" };
/* The Instagram phone above the videos. Numbers as shown on Instagram on Jan 1, 2027; pictures are in ig/ (a = profile, h0-h3 = highlights, p00 and on = all posts, links in ig/posts.js). */
const INSTA = { user:"isaevaa.al", posts:379, followers:5668, following:408, name:"♡ алла | beauty & уютный lifestyle 🏡🎀",
 bio:["домик в лесу и пруд — моя маленькая жизнь мечты 🏡✨","🎀 beauty • sport • slow life 🌿"], link:"t.me/isaevaaalla", stories:["stretch","sporty","it’s me💋","week’n’d"] };
const WORKS = [
 {id:"DQPjRt9DNDF",cat:"home",brand:"Личный блог",brandEn:"Personal blog",ru:"Зарплата жены",en:"The wife’s salary",views:"2.2M",tone:"rose",video:"videos/DQPjRt9DNDF.mp4",clip:"previews/DQPjRt9DNDF.mp4",poster:"posters/DQPjRt9DNDF.jpg"},
 {id:"DZK39m_uxFQ",cat:"sport",brand:"DD Stretching × Yougo",ru:"Пилатес на реформере",en:"Reformer pilates",views:"",tone:"sand",video:"videos/DZK39m_uxFQ.mp4",clip:"previews/DZK39m_uxFQ.mp4",poster:"posters/DZK39m_uxFQ.jpg"},
 {id:"Da0c6XGODHY",cat:"unbox",brand:"Золотое Яблоко",brandEn:"Golden Apple",ru:"Большая бьюти-распаковка",en:"The big beauty haul",views:"106K",tone:"lime",video:"videos/Da0c6XGODHY.mp4",clip:"previews/Da0c6XGODHY.mp4",poster:"posters/Da0c6XGODHY.jpg"},
 {id:"DVbcCLHDE6H",cat:"home unbox",brand:"Личный блог",brandEn:"Personal blog",ru:"Распаковка товаров для дома",en:"Home goods haul",views:"340K",tone:"milk",video:"videos/DVbcCLHDE6H.mp4",clip:"previews/DVbcCLHDE6H.mp4",poster:"posters/DVbcCLHDE6H.jpg"},
 {id:"DWRunpgjJVq",cat:"sport",brand:"Santari",ru:"Йога на террасе",en:"Yoga on the terrace",views:"",tone:"moss",video:"videos/DWRunpgjJVq.mp4",clip:"previews/DWRunpgjJVq.mp4",poster:"posters/DWRunpgjJVq.jpg"},
 {id:"Dahlu_eNLc9",cat:"skin",brand:"PUSY",ru:"Утренний комплекс против отёков",en:"Morning de-puff routine",views:"",tone:"blush",video:"videos/Dahlu_eNLc9.mp4",clip:"previews/Dahlu_eNLc9.mp4",poster:"posters/Dahlu_eNLc9.jpg"},
 {id:"DfkaLDeOB3W",cat:"home",brand:"Личный блог",brandEn:"Personal blog",ru:"На что уходит зарплата жены",en:"Where the wife’s salary goes",views:"50.9K",tone:"rose",video:"videos/DfkaLDeOB3W.mp4",clip:"previews/DfkaLDeOB3W.mp4",poster:"posters/DfkaLDeOB3W.jpg"},
 {id:"DZ-U750uz-y",cat:"food",brand:"Humbl Cookies",ru:"Обзор коробки печенья",en:"Cookie box review",views:"",tone:"rose",video:"videos/DZ-U750uz-y.mp4",clip:"previews/DZ-U750uz-y.mp4",poster:"posters/DZ-U750uz-y.jpg"},
 {id:"DWPacm_jHgB",cat:"sport",brand:"Идея для фитнес-студий",brandEn:"Idea for fitness studios",ru:"Йога, растяжка, пилатес",en:"Yoga, stretching, pilates",views:"",tone:"berry",video:"videos/DWPacm_jHgB.mp4",clip:"previews/DWPacm_jHgB.mp4",poster:"posters/DWPacm_jHgB.jpg"},
 {id:"DfcvRXCuZ3a",cat:"unbox",brand:"Золотое Яблоко",brandEn:"Golden Apple",ru:"Распаковка почти на 60 тысяч",en:"A 60,000-ruble unboxing",views:"96.4K",tone:"moss",video:"videos/DfcvRXCuZ3a.mp4",clip:"previews/DfcvRXCuZ3a.mp4",poster:"posters/DfcvRXCuZ3a.jpg"},
 {id:"DewTVj6OB7k",cat:"home",brand:"Marshmallow Sleep",ru:"День под одеялом",en:"A day under the duvet",views:"13.2K",tone:"milk",video:"videos/DewTVj6OB7k.mp4",clip:"previews/DewTVj6OB7k.mp4",poster:"posters/DewTVj6OB7k.jpg"},
 {id:"DapfE0fs2tV",cat:"skin",brand:"Medi-Peel",ru:"Баночки на каждый день",en:"Everyday skincare",views:"",tone:"sand",video:"videos/DapfE0fs2tV.mp4",clip:"previews/DapfE0fs2tV.mp4",poster:"posters/DapfE0fs2tV.jpg"},
 {id:"DeKY9WtOYYh",cat:"sport",brand:"Идея для йога-одежды",brandEn:"Idea for yoga wear",ru:"Тренировка в любую погоду",en:"A workout in any weather",views:"",tone:"cocoa",video:"videos/DeKY9WtOYYh.mp4",clip:"previews/DeKY9WtOYYh.mp4",poster:"posters/DeKY9WtOYYh.jpg"},
 {id:"Dg-B9IyBwLa",cat:"food",brand:"Frambini",ru:"Клубника в шоколаде",en:"Chocolate strawberries",views:"",tone:"berry",video:"videos/Dg-B9IyBwLa.mp4",clip:"previews/Dg-B9IyBwLa.mp4",poster:"posters/Dg-B9IyBwLa.jpg"},
 {id:"DXxAM0lvhXa",cat:"home",brand:"Maluna",ru:"Почему я люблю сидеть дома",en:"Why I love staying home",views:"",tone:"blush",video:"videos/DXxAM0lvhXa.mp4",clip:"previews/DXxAM0lvhXa.mp4",poster:"posters/DXxAM0lvhXa.jpg"},
 {id:"DdMSJgkMC8f",cat:"skin unbox",brand:"VT Cosmetics",ru:"Любимые и проверенные",en:"Tried and loved",views:"",tone:"ice",video:"videos/DdMSJgkMC8f.mp4",clip:"previews/DdMSJgkMC8f.mp4",poster:"posters/DdMSJgkMC8f.jpg"},
 {id:"DcGhIKzsx8f",cat:"sport home",brand:"Идея для йога-одежды",brandEn:"Idea for yoga wear",ru:"Утро начинается с йоги",en:"Mornings start with yoga",views:"",tone:"moss",video:"videos/DcGhIKzsx8f.mp4",clip:"previews/DcGhIKzsx8f.mp4",poster:"posters/DcGhIKzsx8f.jpg"},
 {id:"DZnNmCGOq9f",cat:"fashion",brand:"SheWear",ru:"Настроение начинается с белья",en:"It starts with lingerie",views:"",tone:"blush",video:"videos/DZnNmCGOq9f.mp4",clip:"previews/DZnNmCGOq9f.mp4",poster:"posters/DZnNmCGOq9f.jpg"},
 {id:"Df7YxX8uLE7",cat:"food unbox",brand:"Cookie Lookie",ru:"Распаковка сладкой бомбы",en:"Sweet unboxing",views:"",tone:"cocoa",video:"videos/Df7YxX8uLE7.mp4",clip:"previews/Df7YxX8uLE7.mp4",poster:"posters/Df7YxX8uLE7.jpg"},
 {id:"DZSNcYKsSE5",cat:"home",brand:"Личный блог",brandEn:"Personal blog",ru:"День со мной",en:"A day with me",views:"19.7K",tone:"moss",video:"videos/DZSNcYKsSE5.mp4",clip:"previews/DZSNcYKsSE5.mp4",poster:"posters/DZSNcYKsSE5.jpg"}
];
const BRANDS = ["Золотое Яблоко","DD Stretching","Yougo","Santari","PUSY","Medi-Peel","VT Cosmetics","Humbl Cookies","Frambini","Marshmallow Sleep","Maluna","SheWear","Cookie Lookie"];
