/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { MasterDossier } from "./types";

const dossierModules = import.meta.glob<MasterDossier>(
  "../content/dossiers/*.json",
  {
    eager: true,
    import: "default",
  },
);

export const MASTERS_DATA = Object.values(dossierModules).sort(
  (a, b) => a.basic.name.localeCompare(b.basic.name),
) satisfies MasterDossier[];
