// Starter catalogue: 8 pieces in each category (32 total).
// Edit freely, then run "npm run seed" to reload it.
// "image" is empty on purpose: the site draws elegant line art until you add a real photo
// (paste a URL or upload from the Admin page).
//
// Row format: [name, metal, material, gemstone, price, stock, featured, description]
const make = (category) => ([name, metal, material, gemstone, price, stock, featured, description]) => ({
  category, name, metal, material, gemstone, price, stock, featured, description,
});

const rings = [
  ["Solitaire Halo Ring", "gold", "18k yellow gold", "Diamond", 285000, 4, true, "A 0.8 ct round diamond ringed by a fine halo of pavé stones, set high on a slim gold band."],
  ["Eternity Band", "rose-gold", "18k rose gold", "Diamond", 198000, 6, true, "Thirty-two small diamonds set all the way around. Stacks well or stands alone."],
  ["Emerald Cut Cocktail Ring", "gold", "22k yellow gold", "Emerald", 164000, 3, false, "A deep green emerald in a bezel setting with a satin gold shank."],
  ["Signet Ring", "silver", "Sterling silver", "", 32000, 15, false, "A flat-top signet with a polished face, ready for an engraved monogram."],
  ["Ruby Three-Stone Ring", "gold", "18k yellow gold", "Ruby", 232000, 3, true, "Three graduated rubies in a claw setting. Bold colour, classic shape."],
  ["Twisted Rope Band", "rose-gold", "14k rose gold", "", 48000, 12, false, "A slim rope-twist band that is light enough to wear every day."],
  ["Sapphire Cushion Ring", "silver", "18k white gold", "Sapphire", 215000, 2, true, "A cushion-cut blue sapphire framed by tiny diamonds."],
  ["Stackable Pearl Ring", "gold", "18k yellow gold", "Freshwater pearl", 54000, 9, false, "A single freshwater pearl on a thin gold band. Made for stacking."],
].map(make("rings"));

const necklaces = [
  ["Pearl Drop Pendant", "gold", "18k yellow gold", "Freshwater pearl", 96000, 8, true, "A single 9 mm freshwater pearl hanging from a fine 45 cm cable chain."],
  ["Diamond Rivière Necklace", "silver", "18k white gold", "Diamond", 395000, 2, true, "Graduated diamonds in one continuous line. Sits just below the collarbone."],
  ["Layered Coin Necklace", "rose-gold", "14k rose gold", "", 74000, 10, false, "Two chains of different lengths with a hammered coin charm."],
  ["Initial Letter Pendant", "gold", "18k yellow gold", "", 42000, 20, false, "Your initial in soft gold script on a delicate chain. Ask us for any letter."],
  ["Emerald Teardrop Pendant", "gold", "22k yellow gold", "Emerald", 128000, 4, true, "A teardrop emerald in a gold frame, hanging from a 42 cm chain."],
  ["Silver Infinity Chain", "silver", "Sterling silver", "", 26000, 18, false, "A fine silver chain with a small infinity link. Everyday and easy."],
  ["Rose Gold Heart Locket", "rose-gold", "18k rose gold", "", 88000, 6, true, "A small heart locket that opens to hold two tiny photos."],
  ["Kundan Choker Set", "gold", "22k yellow gold", "Kundan", 245000, 2, true, "A bridal choker with matching earrings, set with polished kundan stones."],
].map(make("necklaces"));

const earrings = [
  ["Sapphire Stud Earrings", "silver", "18k white gold", "Sapphire", 118000, 5, true, "Round blue sapphires in four-prong settings with secure screw backs."],
  ["Gold Hoop Earrings", "gold", "18k yellow gold", "", 58000, 12, false, "25 mm hoops with a rounded profile. Hollow, so they feel like nothing."],
  ["Jhumka Chandelier Earrings", "gold", "22k yellow gold", "Ruby", 176000, 3, true, "A traditional dome with ruby accents and tiny gold beads along the hem."],
  ["Pearl Drop Earrings", "gold", "18k yellow gold", "Freshwater pearl", 64000, 9, true, "Freshwater pearls hanging from small gold studs."],
  ["Diamond Huggie Hoops", "silver", "18k white gold", "Diamond", 142000, 4, true, "Small hoops lined with diamonds, made to hug the earlobe."],
  ["Rose Gold Leaf Studs", "rose-gold", "14k rose gold", "", 39000, 14, false, "A tiny leaf with a hand-brushed finish. Light and easy for daily wear."],
  ["Ruby Stud Earrings", "gold", "18k yellow gold", "Ruby", 99000, 6, false, "Deep red rubies in simple gold settings."],
  ["Silver Ear Cuff Pair", "silver", "Sterling silver", "", 18000, 25, false, "No piercing needed. Two sleek cuffs that slip on and stay put."],
].map(make("earrings"));

const bracelets = [
  ["Tennis Bracelet", "silver", "18k white gold", "Diamond", 320000, 2, true, "Forty-two matched diamonds on a flexible line with a double safety clasp."],
  ["Bangle Pair", "gold", "22k yellow gold", "", 210000, 7, true, "A matched pair of hand-polished bangles, sold as two. Size 2.4 or 2.6 on request."],
  ["Charm Bracelet", "silver", "Sterling silver", "", 36000, 16, false, "A chain with three small charms: a heart, a star and a moon."],
  ["Diamond Bar Bracelet", "rose-gold", "18k rose gold", "Diamond", 156000, 5, true, "A slim bar of diamonds on a fine chain that adjusts to your wrist."],
  ["Cuban Link Bracelet", "gold", "22k yellow gold", "", 188000, 4, false, "Solid curb links with a smooth, heavy feel and a lobster clasp."],
  ["Pearl Strand Bracelet", "gold", "18k yellow gold", "Freshwater pearl", 72000, 8, false, "Freshwater pearls knotted between small gold beads."],
  ["Emerald Chain Bracelet", "gold", "18k yellow gold", "Emerald", 134000, 3, true, "Five emeralds spaced along a delicate gold chain."],
  ["Hammered Cuff", "rose-gold", "14k rose gold", "", 61000, 9, false, "An open cuff with a hand-hammered surface that catches the light."],
].map(make("bracelets"));

export default [...rings, ...necklaces, ...earrings, ...bracelets];
