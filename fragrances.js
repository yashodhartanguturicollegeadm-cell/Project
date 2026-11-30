// Each object in the array is one fragance. Page builds on one card per object
const fragances = [
  {
    // each object has a id number to each fraganace a unqiure label. 
    id: 1, 
    Fragance:  "Parfums De Marly Althair EDP", //Main fragance 
    DupeFragance:  "Liquid Brun", //The cheaper dupe
    brand: "French Avenue", //the brand where the dupe comes from
    DupeImage: "Image/LiquidBurn.jpg", //The image 
    //Each fragance has a top, middle, and base notes with their names and images
    TopNotes: [
        {name: "Cinnamon", image: "Image/Cinnamon.jpg" },
        {name: "Orange Blossom", image: "Image/OrangeBlossom.jpg"},
        {name: "Cardamom", image: "Image/Cardamom.jpg"}, 
        {name: "Bergamot", image: "Image/Bergamot.jpg"}
              ],
    MiddleNotes: [
        {name: "Bourbon Vanilla", image: "Image/BourbonVanilla.jpg"}, 
        {name: "Elemi", image: "Image/elemi.jpg"}
    ], 
    BaseNotes: [
        {name: "Praline", image: "Image/Praline.jpg"}, 
        {name: "Ambroxan", image: "Image/Ambroxan.jpg"}, 
        {name: "Musk", image: "Image/Musk.jpg"}, 
        {name: "Guaiac Wood", image: "Image/GuaiacWood.jpg"}
    ],
    Similarlyscore: "90%-95%", //How much is the dupe closer to the original
    OriginalPrice: 234.99, //Price of the oringial
    DupePrice: 24.49, //Price of the dupe
    Size: "3.4 oz", //Size of the bottle
    PriceChecked: "Nov 28th, 2026", //When the price was last check
    Buylink: "https://www.jomashop.com/fragrance-world-mens-french-avenue-liquid-brun-edp-spray-3-4-oz-fragrances-6290360375694.html" //The dupe buy link
  }, 
  {
    id: 2, 
    Fragance:  "Creed Absolu Aventus EDP",
    DupeFragance:  "Afnan Supremacy Collector's Edition", 
    brand: "Afnan",
    DupeImage: "Image/Afnan.jpg",
    TopNotes: [
        {name: "Pineapple", image: "Image/pineapple.jpg" },
        {name: "Apple", image: "Image/Apple.jpg"},
        {name: "White Flowers", image: "Image/WhiteFlowers.jpg"}, 
        {name: "Bergamot", image: "Image/Bergamot.jpg"}
              ],
    MiddleNotes: [
        {name: "Orange Blossom", image: "Image/OrangeBlossom.jpg"}, 
        {name: "Birch", image: "Image/Birch.jpg"}, 
        {name: "Amber", image: "Image/Amber.jpg"}
    ], 
    BaseNotes: [
        {name: "Oak moss", image: "Image/oakmoss.jpg"}, 
        {name: "Ambergris", image: "Image/Ambergris.jpg"}, 
        {name: "Musk", image: "Image/Musk.jpg"}
    ],
    Similarlyscore: "86%",
    OriginalPrice: 460.74,
    DupePrice: 54.99,
    Size: "3.4 oz",
    PriceChecked: "Nov 28th, 2026",
    Buylink: "https://www.jomashop.com/afnan-mens-supremacy-collectors-edition-edp-spray-3-4-oz-fragrances-6290171075073.html"
  }, 
   {
    id: 3, 
    Fragance:  "Jean Paul Gaultier Ultra Male.",
    DupeFragance:  "Afnan 9 PM Eau De Parfum", 
    brand: "Afnan",
    DupeImage: "Image/9PM.jpg",
    TopNotes: [
        {name: "Cardamom", image: "Image/Cardamom.jpg" },
        {name: "Nutmeg", image: "Image/Nutmeg.jpg"}, 
        {name: "Elemi", image: "Image/elemi.jpg"}
              ],
    MiddleNotes: [
        {name: "Pimento", image: "Image/Pimento.jpg"}, 
        {name: "Leather", image: "Image/Leather.jpg"}, 
        {name: "Lavender", image: "Image/Lavender.jpg"}
    ], 
    BaseNotes: [
        {name: "Vanilla", image: "Image/BourbonVanilla.jpg"}, 
        {name: "Patchouli", image: "Image/Patchoil.jpg"}, 
        {name: "Labdanum", image: "Image/Labdumun.jpg"}, 
        {name: "Rock rose", image: "Image/Rockrose.jpg"}
    ],
    Similarlyscore: "95%",
    OriginalPrice: 99.98,
    DupePrice: 37.99,
    Size: "3.4 oz",
    PriceChecked: "Nov 28th, 2026",
    Buylink: "https://www.jomashop.com/afnan-unisex-9pm-elixir-extrait-de-parfum-spray-3-4-oz-fragrances-6290171075738.html"
  } 
  
];
//Empty row trying to be found to set the cards
const container = document.getElementById("container");
//It clears anything in it so that cards are not duplicated 
container.innerHTML = "";
//The saving pill 
//Finds how much is being saved when you buy the dupe compared to the original and then calulates the percentage set to 2 decimals
const priceHTML = (f) => {
  if (!f.OriginalPrice || !f.DupePrice) return "";
  const save = f.OriginalPrice - f.DupePrice;
  const percent = Math.round((save / f.OriginalPrice) * 100);
  //What this does is that it displays the amount of money  of how much you are saving and then the percentage
  return `
    <div class="price-save">
      Saving $${save.toFixed(2)} <span>(${percent}% less)</span> 
    </div>`;
};
//This is building the cards for the fragance. Once for every fragance in the array above
fragances.forEach(fragrance => {
  //This helper turn a list of notes into littler circular pictures with labels. 
  //The .map() builds one HTML block per note, and .join("") puts then in one string
  const createNotesHTML = (notesArray) => {
    return notesArray.map(note => `
     <div class = "note-icon-container d-flex flex-column align-items-center">
       <img src = "${note.image}" alt="${note.name}" class = "note-img shadow-sm">
       <span class = "note-label">${note.name}</span>
     </div>
     `).join(""); 
  }; 
  //Adds the fragance card to the page
  // Each ${...} adds data into the template. Cold-md-4 makes 3 cards per row larger on larger screens.
  container.innerHTML += ` 
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm h-100 bg-dark text-light p-3">
        <img src="${fragrance.DupeImage}" class="card-img-top rounded" alt="${fragrance.DupeFragance}" style=" margin: 0 auto; display: block; width: auto; max-width: 100%; max-height: 280px; object-fit: contain; padding: 10px; border-radius: 12px;">
        <div class="card-body px-0">
          <h4 class="card-title fw-bold">${fragrance.DupeFragance}</h4>
          <p class="text-light small mb-3">${fragrance.brand} • Dupe of ${fragrance.Fragance}</p>
          <!-- Top Notes -->
          <div class="mb-2">
            <span class="text-uppercase text-secondary fw-bold" style="font-size: 0.7rem;">Top Notes</span>
            <div class="d-flex flex-wrap gap-2 mt-1">
              ${createNotesHTML(fragrance.TopNotes)}
            </div>
          </div>
          <!-- Middle Notes -->
          <div class="mb-2">
            <span class="text-uppercase text-secondary fw-bold" style="font-size: 0.7rem;">Middle Notes</span>
            <div class="d-flex flex-wrap gap-2 mt-1">
              ${createNotesHTML(fragrance.MiddleNotes)}
            </div>
          </div>
          <!-- Base Notes -->
          <div class="mb-2">
            <span class="text-uppercase text-secondary fw-bold" style="font-size: 0.7rem;">Base Notes</span>
            <div class="d-flex flex-wrap gap-2 mt-1">
              ${createNotesHTML(fragrance.BaseNotes)}
            </div>
          </div>
          <!-- Similarity Score -->
          <p class="small mt-3 mb-0">Similarity: <strong>${fragrance.Similarlyscore}</strong></p>
          <!-- Savings -->
          <div class="mt-3">
            ${priceHTML(fragrance)}
            <div class="price-date">Prices checked ${fragrance.PriceChecked} • ${fragrance.Size}</div>
          </div>
          <!-- Buy Button -->
          <a href="${fragrance.Buylink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm mt-3">Buy the dupe</a>
        </div>
      </div>
    </div>
    `;                                                                                 
});
