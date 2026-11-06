# Package Responsibility Matrix

This file says which package owns which responsibility in this Creatio workspace, and where new work belongs.
Read it before you add a schema, data binding, setting or file, so things land in the right package.

> Keep this file current. When you add a package, a schema type or an area of responsibility, update the matrix
> in the same commit.

## 1. Packages

| Package | Kind | In workspace | Depends on | Responsible for | Not responsible for | Owner |
|---|---|---|---|---|---|---|
| `SQUYacht` | Customer app package (app code `SQUYacht`, "Yacht management") | Yes, `packages/SQUYacht` | `SQUMain` | Everything in the Yacht management app: data model, Freedom UI pages, server logic, web service, processes, business rules, lookups and seed data, system settings, navigation, and currently the SQU branding | Shared logic other apps need (put that in a shared package, see §4) | _TBD_ |
| `Custom` | Creatio default customer package | Yes, `packages/Custom` (empty) | `CrtCore` | Nothing. Leave it empty. | Any app logic. Creatio puts unbound changes here by default, so move anything that lands here into its real package | n/a |
| `SQUMain` | Shared base package on the environment | **No** (environment only) | n/a | Shared items that `SQUYacht` builds on | n/a | _TBD_ |

## 2. Responsibility areas inside `SQUYacht`

| Area | Schemas / folders | Schema type | Notes |
|---|---|---|---|
| Data model: yacht | `SQUYacht` | Entity | Main object; price column `SQUPrice`, lookups to drive type and status |
| Data model: rentals | `SQUYachtRental` | Entity | Rentals of a yacht |
| Data model: categories | `SQUYachtCategory`, `SQUCategoryInYacht` | Entity | Category lookup + many-to-many link |
| Lookups | `SQUYachtDriveType`, `SQUYachtStatus` | Entity | Values seeded in `Data/SQUYachtDriveType_Values`, registered via `Data/Lookup_*` |
| Server validation | `SQUYachtEvents` (`YachtEntityEventListener`) | Source code (C#) | Price limits on save, read from system settings |
| Web service | `SQUYachtService` (`YachtService`, `YachtAfloatStatusProvider`) | Source code (C#) | `GetMaxPriceByDriveTypeId` (afloat status from `SQUYachtAfloatStatus`), `GetExample` |
| Processes | `SQUYachtAvgPrice`, `SQUYachtRental3Inserts` | Process | Average price calc; rental generation |
| Freedom UI pages | `SQUYacht_ListPage`, `SQUYacht_FormPage`, `SQUYacht_Detail`, `SQUYachtAvgPriceMini`, `SQUYachtRentalMini` | Client unit | List / form / detail / mini pages |
| Business rules & page add-ons | `SQUYachtBusinessRule`, `SQUYacht_FormPageBusinessRule`, `SQUYachtRelatedPage`, `SQUYachtRentalRelatedPage` | Add-on | Field rules and related-page wiring |
| Configuration | `Data/SysSettings_SQUYachtMinPrice`, `Data/SysSettings_SQUYachtMaxPrice`, `Data/SysSettings_SQUYachtAfloatStatus` (+ `SysSettingsValue_*`) | Data binding | Business limits and lookup record ids; no hard-coded values in code |
| Navigation | `Data/SysModule_*`, `SysModuleEntity_*`, `SysModuleInWorkplace_*`, `SysWorkplace_*`, `SysAdminUnitInWorkplace_*`, `SysDetail_*`, `SysImage_SectionIcon_*` | Data binding | Section, workplaces (`MyApps`, `SQUTraining`) and access |
| Branding | `Files/themes/<id>/`, `Data/SysSettingsValue_*Logo*`, `SysSettingsValue_FaviconImage`, `SysImage_ShellBackground`, `Feature_UsePanelIconBackground`; source assets in `.branding/` | Files + data binding | Sultan Qaboos University theme; see TD-07 in the technical debt file |
| Unit tests | `tests/SQUYacht/` (not scaffolded yet) | Test project | Must be created with `clio unit-test --package SQUYacht` |

## 3. Who does what (RACI)

R = Responsible, A = Accountable, C = Consulted, I = Informed. Fill in names when roles are assigned.

| Activity | Developer | Tech lead | Business analyst | Trainer / demo owner |
|---|---|---|---|---|
| New entity / column | R | A | C | I |
| New Freedom UI page or rule | R | A | C | I |
| Server logic (C#) + unit tests | R | A | I | I |
| System setting values | R | A | C | I |
| Branding / theme | R | C | I | A |
| Package dependency changes | C | R/A | I | I |
| Technical debt triage | C | R/A | I | I |

## 4. Where does new work go?

| You are adding… | Put it in | Why |
|---|---|---|
| Anything specific to yachts or rentals | `SQUYacht` | The app owns its whole vertical slice |
| Something a second app will also use | A shared package (`SQUMain` or a new `SQUCommon`), never `SQUYacht` | Avoids other apps depending on `SQUYacht` |
| Branding for the whole site | `SQUYacht` for now; a dedicated `SQUBranding` package is the target (TD-07) | Branding is not app logic |
| Anything | Never `Custom` | `Custom` cannot be shipped as part of the app |

Before you add a package dependency, check it doesn't create a cycle, and update §1 in the same commit.
