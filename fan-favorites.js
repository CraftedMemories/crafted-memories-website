const fanFavoritesVazen = [
  {
    name: "Amy Winehouse",
    image: "A383C0F9-3424-445E-A973-BFA6EA468EBE.jpeg",
    price: "€17,50"
  },
  {
    name: "Peaky Blinders",
    image: "4CC73CB2-A297-49A9-A15D-7CFB54C53876.jpeg",
    price: "€17,50"
  },
  {
    name: "Marilyn Monroe",
    image: "6D89D0C3-C4ED-4675-84BA-D15532F8EE0F.jpeg",
    price: "€15,00"
  },
  {
    name: "Harry Styles",
    image: "4C26C4FC-8AE5-46C2-9B08-DF71D7BEDDBC.png",
    price: "€40,00"
  },
  {
    name: "Stitch",
    image: "E5167A01-439E-44B3-B6EF-FB97EE41AAE4.png",
    price: "€17,50"
  },
  {
    name: "Winnie The Pooh",
    image: "43E42BC7-C70E-4E8C-BAE5-15466E6D4306.png",
    price: "€15,00"
  },
  {
    name: "Mickey Mouse",
    image: "DDD24EEC-D693-40B2-B2EA-E6A6AE6B3F89.png",
    price: "€15,00"
  },
  {
    name: "Harry Potter",
    image: "7553D010-FBB5-44AD-87B1-C3F27536C521.png",
    price: "€22,50"
  }
];

const fanFavoritesVerkocht = [
  {
  name: "Minnie Mouse",
  image: "0F63F924-FC5A-4E6B-A31A-DF6C69DEEE0E.png",
},
  {
  name: "Minnie Mouse LV",
  image: "65D23F69-B59B-4C34-BB99-0719485CBEE6.png",
},
{
  name: "Alice In Wonderland",
  image: "CEBC34FC-EA16-49DB-96A3-792650DEFAFC.png",
},
{
  name: "Mario Kart",
  image: "BC60183B-3ED3-424C-AA96-0AA3F548E031.png",
},
   {
    name: "Mafia Royale",
    image: "31FB12F1-5037-4913-88D0-F16992F3C587.png",
  },
  {
    name: "Andre Hazes",
    image: "CF307AEF-E558-4D1A-8627-5620C2901444.jpeg"
  },
  {
    name: "Betty Boop",
    image: "A2A41468-14C0-4466-A314-8E4B9229496D.jpeg"
  },
  {
    name: "Woezel & Pip",
    image: "0D17E4DB-FA7A-4909-A952-78E06C297F8D.jpeg"
  },
  {
    name: "System of a down",
    image: "281F24FC-984F-4AF9-BEBC-5D1489805AB6.jpeg"
  },
  {
    name: "ADO - onze trots",
    image: "276E7A3E-827C-478C-92FA-A1EAD0221406.jpeg"
  },
  {
    name: "Gramps Morgan",
    image: "278E7E8E-BB40-4950-A5B6-4D31384AF3F7.jpeg"
  },
  {
    name: "UB40",
    image: "2911B43E-1510-4987-B78A-06A213E4C996.jpeg"
  },
  {
    name: "Bob Marley",
    image: "88E6D3C8-DB87-453A-90C9-50120182B34C.jpeg"
  },
  {
    name: "The Beatles",
    image: "DFE7C088-A237-4C98-99BC-C540738210A0.jpeg"
  },
  {
    name: "ADO Den Haag",
    image: "D450169A-BEB9-4834-A5CA-FE6380DABC86.jpeg"
  },
  {
    name: "Elvis Presley",
    image: "0C311DF8-5453-46C5-9B6B-8F7A255EAC0F.jpeg"
  },
  {
    name: "Billie Eilish",
    image: "6A128979-BD3B-43CF-99D5-27560303B61A.jpeg"
  }
];

const beschikbaarGrid = document.getElementById("fan-favorites-beschikbaar");
const verkochtGrid = document.getElementById("fan-favorites-verkocht");

fanFavoritesVazen.forEach((vaas) => {
  const kaart = document.createElement("div");
  kaart.className = "fotoboek-item";

  kaart.innerHTML = `
    <a href="vaas.html?naam=${encodeURIComponent(vaas.name)}">
      <img src="${vaas.image}" alt="${vaas.name} vaas">
    </a>
    <h2>${vaas.name}</h2>
    <p>${vaas.price}</p>
  `;

  beschikbaarGrid.appendChild(kaart);
});

fanFavoritesVerkocht.forEach((vaas) => {
  const kaart = document.createElement("div");
  kaart.className = "fotoboek-item";

  kaart.innerHTML = `
    <img src="${vaas.image}" alt="${vaas.name} vaas">
    <h2>${vaas.name}</h2>
    <p>SOLD OUT</p>
  `;

  verkochtGrid.appendChild(kaart);
});
