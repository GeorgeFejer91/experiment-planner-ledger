import { canonicalJson } from "./canonical.js";

export const PLANNER_ASSET_BUNDLE_SCHEMA = "affect-research-planner-asset-bundle";

/** Project files and native transport use the same canonical bundle.
 * The inner manifest and historical recipe bytes keep their identities. */
export function plannerRecipeTransportText(document) {
  if (![5, 6].includes(document?.recipe?.version)) return document.canonicalSourceText;
  return `${canonicalJson({ schema: PLANNER_ASSET_BUNDLE_SCHEMA, version: 1,
    recipeSourceText: document.canonicalSourceText, questionnaireAssets: document.questionnaireAssets })}\n`;
}

export const plannerRecipeContent = document => document.resolvedRecipe ?? document.recipe;
