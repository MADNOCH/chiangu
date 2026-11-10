# NMNRT source-bank integration report

## Integration

A separate **Ngân hàng câu hỏi nguồn** page has been added at `nmnrt/bank/index.html` and linked from **Nguồn & dữ liệu** in NMNRT. It is a searchable, filterable reference catalogue for the three newly supplied Grade 10–12 banks.

The original NMNRT reviewed quiz bank, learning data, scoring core, HS2 materials, and progress-storage namespace are not replaced. The new source bank is deliberately not mixed into scored practice: source answer keys have not been independently verified, and some entries are incomplete, repeated, image-dependent, or not multiple-choice questions.

## Inventory of the newly supplied source files

| Grade | All source records | Four-option MCQ with integer key | True/false blocks | Other records | Blank/placeholder question text |
|---|---:|---:|---:|---:|---:|
| 10 | 1,582 | 646 | 91 | 845 | 8 |
| 11 | 787 | 398 | 107 | 282 | 46 |
| 12 | 1,140 | 545 | 166 | 429 | 19 |
| **Total** | **3,509** | **1,589** | **364** | **1,556** | **73** |

These are record counts, not counts of unique or verified questions. The source includes multiple-choice items, true/false blocks, short-answer/essay material, and entries with missing or placeholder question text.

A normalized-text screening found repeated prompt strings in the source snapshots (10 additional repeats in Grade 10, 49 in Grade 11 and 48 in Grade 12). This is a screening signal only: similar wording can be intentional, and normalization can conflate distinct notation or context.

## Differences from the previously bundled snapshots

The three newly supplied JavaScript bank files have different SHA-256 hashes from the snapshots already bundled in the website and documented in the earlier NMNRT review. The new versions are preserved separately under `nmnrt/bank/source/`; the existing root-level files and prior audit reports remain untouched.

| Grade | New source SHA-256 |
|---|---|
| 10 | `234f30fd3239e58f9b946d454ae7d3c54c86fb2a2277852ffaf9ab0e9127b32e` |
| 11 | `e751ca2657c3b312517e4dbf33702177257b0499e368f63e59247e6c149092e9` |
| 12 | `d82972fa6247a9b9fa2336f323f2748cff0d70ee91dcad8d307945a5ed7db6bb` |

## Catalogue features

- Search across question text, option text, statement text, source group, level and answer text.
- Filter by Grade 10, 11 or 12.
- Filter by multiple-choice, true/false, or written-answer record type.
- Filter by source level 1–5.
- Paginated results (25 records per page).
- Original answer/key hidden until the reader opens its disclosure.
- Source key is labelled as unverified and is not submitted to NMNRT scoring or progress storage.
- Stable source locator displayed as grade, group, level and zero-based record index.

## Preservation and validation

- All 3,509 source records are retained in `bank-data.json`; no source question was silently discarded.
- Original three JavaScript files and the corresponding source HTML pages are retained under `source/`.
- Existing `nmnrt/data.js`, `core.js`, `learning-data.js`, `learning.js`, HS2 files and progress-storage namespace are unchanged.
- Only `nmnrt/app.js` was edited among the existing application files, to add a link and a short explanation in **Nguồn & dữ liệu**.
- JavaScript syntax checks passed for the edited app and the new catalogue script.
- The JSON file parses and contains exactly 3,509 records; all three grades and all five source levels are represented where present.
- The catalogue is a reference viewer, not a scientific certification of the original answer keys. The next step for adding questions to scored revision is a separate editorial pass: compare candidates with current NMNRT cards, check the science and assumptions, rewrite them clearly, and add only validated items.

## Known source limitations

- Some source image values are external paths; image binaries are not guaranteed to be present in the supplied archives. Their original path is retained and displayed.
- Seventy-three records have blank or placeholder question text in the source snapshot.
- Grade 12 contains one record with the misspelled key property `anwer`; it is preserved as supplied and is not silently corrected.
- Repeated prompts and unusual source fields are not automatically repaired.
