import db from "../db.js";

const products = [
  {
    slug: "retatrutide",
    name: "Retatrutide",
    category: "weight-loss",
    summary: "Triple-agonist research peptide with detailed handling notes.",
    tests: "coa,hplc",
    popularity: 1
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "cosmetic",
    summary: "Copper peptide supplied with documentation and stability guidance.",
    tests: "coa,hplc,ms",
    popularity: 3
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    category: "performance",
    summary: "Research-grade peptide with batch COA access.",
    tests: "coa,hplc",
    popularity: 2
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "nootropics",
    summary: "Selective research peptide with storage and use guidance.",
    tests: "coa,hplc",
    popularity: 5
  },
  {
    slug: "tb-500",
    name: "TB-500",
    category: "performance",
    summary: "Thymosin beta-4 fragment supplied with documentation.",
    tests: "coa,ms",
    popularity: 4
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    category: "weight-loss",
    summary: "GLP-1 research peptide supplied with batch documentation.",
    tests: "coa,hplc",
    popularity: 6
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    category: "weight-loss",
    summary: "Dual-agonist research peptide with COA access.",
    tests: "coa,hplc",
    popularity: 7
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    category: "performance",
    summary: "Growth hormone releasing peptide supplied as powder.",
    tests: "coa,hplc",
    popularity: 8
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "performance",
    summary: "Performance-focused research peptide with batch COA.",
    tests: "coa,hplc",
    popularity: 9
  },
  {
    slug: "sermorelin",
    name: "Sermorelin",
    category: "performance",
    summary: "Growth hormone secretagogue supplied with documentation.",
    tests: "coa,hplc",
    popularity: 10
  },
  {
    slug: "aod-9604",
    name: "AOD-9604",
    category: "weight-loss",
    summary: "Research peptide supplied as powder with COA access.",
    tests: "coa,hplc",
    popularity: 11
  },
  {
    slug: "argireline",
    name: "Argireline",
    category: "cosmetic",
    summary: "Cosmetic peptide supplied with batch documentation.",
    tests: "coa,hplc,ms",
    popularity: 12
  },
  {
    slug: "matrixyl",
    name: "Matrixyl",
    category: "cosmetic",
    summary: "Cosmetic peptide supplied as powder with COA access.",
    tests: "coa,hplc,ms",
    popularity: 13
  },
  {
    slug: "mk-677",
    name: "MK-677",
    category: "performance",
    summary: "Performance research compound with batch documentation.",
    tests: "coa,hplc",
    popularity: 14
  },
  {
    slug: "collagen-peptides",
    name: "Collagen Peptides",
    category: "cosmetic",
    summary: "Cosmetic-grade peptide blend supplied as powder.",
    tests: "coa,hplc",
    popularity: 15
  },
  {
    slug: "pt-141",
    name: "PT-141",
    category: "performance",
    summary: "Performance peptide supplied with batch-level documentation.",
    tests: "coa,hplc",
    popularity: 16
  },
  {
    slug: "epitalon",
    name: "Epitalon",
    category: "nootropics",
    summary: "Nootropic research peptide supplied as powder.",
    tests: "coa,hplc",
    popularity: 17
  },
  {
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    category: "performance",
    summary: "Performance peptide supplied with batch documentation.",
    tests: "coa,hplc",
    popularity: 18
  },
  {
    slug: "selank",
    name: "Selank",
    category: "nootropics",
    summary: "Nootropic research peptide supplied with COA access.",
    tests: "coa,hplc",
    popularity: 19
  },
  {
    slug: "semax",
    name: "Semax",
    category: "nootropics",
    summary: "Nootropic research peptide supplied as powder.",
    tests: "coa,hplc",
    popularity: 20
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    category: "performance",
    summary: "Performance peptide supplied with batch documentation.",
    tests: "coa,hplc",
    popularity: 21
  },
  {
    slug: "dsip",
    name: "DSIP",
    category: "nootropics",
    summary: "Nootropic research peptide supplied as powder.",
    tests: "coa,hplc",
    popularity: 22
  }
];

const insert = db.prepare(`
  INSERT INTO products (slug, name, category, summary, tests, popularity)
  VALUES (@slug, @name, @category, @summary, @tests, @popularity)
`);

const deleteAll = db.prepare("DELETE FROM products");

const seed = db.transaction(() => {
  deleteAll.run();
  products.forEach((product) => insert.run(product));
});

seed();

console.log(`Seeded ${products.length} products.`);
