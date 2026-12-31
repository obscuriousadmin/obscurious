/* Obscurious settings you can change without touching the rest of the code. */
window.GAME_CONFIG = {
  /* The game's name, shown in the header, on the title screen and on the share card.
     If you change it, also change the two "Obscurious" lines near the top of index.html
     (<title> and og:title) so shared links show the new name. */
  gameName: "Obscurious",

  /* The day game #1 is played, written as year-month-day.
     Set it once before you launch and don't change it afterwards:
     it sets the game numbers and the order of the automatic prompts. */
  launchDate: "2026-12-31",

  /* The link added to the bottom of share cards. Leave empty to use the page's own address. */
  shareUrl: "",

  /* World rank. Leave both empty and the game works normally, just without ranks.
     To turn ranks on, create a free Supabase project, run setup.sql in it,
     then paste your Project URL and your publishable (or anon) key between the quotes. */
  supabaseUrl: "",
  supabaseKey: ""
};
