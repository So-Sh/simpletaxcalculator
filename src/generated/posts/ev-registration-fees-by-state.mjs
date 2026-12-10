import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  }, {Callout, DataTable, FaqAccordion, TableOfContents} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!DataTable) _missingMdxReference("DataTable", true);
  if (!FaqAccordion) _missingMdxReference("FaqAccordion", true);
  if (!TableOfContents) _missingMdxReference("TableOfContents", true);
  return _jsxs(_Fragment, {
    children: [_jsx(TableOfContents, {
      data: "[\r\n{ \"label\": \"What this table measures\", \"href\": \"#what-it-measures\" },\r\n{ \"label\": \"EV registration fees by state\", \"href\": \"#fees-by-state\" },\r\n{ \"label\": \"How to read the table\", \"href\": \"#how-to-read\" },\r\n{ \"label\": \"Highest and lowest EV fees\", \"href\": \"#highest-lowest\" },\r\n{ \"label\": \"States with no additional EV fee\", \"href\": \"#no-fee\" },\r\n{ \"label\": \"Scheduled changes\", \"href\": \"#changes\" },\r\n{ \"label\": \"Per-mile alternatives\", \"href\": \"#per-mile\" },\r\n{ \"label\": \"Taxes on public charging\", \"href\": \"#charging-taxes\" },\r\n{ \"label\": \"Why states charge these fees\", \"href\": \"#why\" },\r\n{ \"label\": \"Purchase incentives\", \"href\": \"#incentives\" },\r\n{ \"label\": \"Quick answers\", \"href\": \"#quick-answers\" },\r\n{ \"label\": \"Methodology and sources\", \"href\": \"#methodology\" }\r\n]"
    }), "\n", _jsx("img", {
      src: "/blog/ev-registration-fees-by-state/og.png",
      alt: "EV regis fee"
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Educational note",
      children: _jsx("p", {
        children: "This article presents public fee data for general information only. It is not tax, legal, or financial advice. State fees change often, and many change on January 1 or July 1. Confirm the current amount with your state's motor vehicle agency before you register."
      })
    }), "\n", _jsx(_components.p, {
      children: "Most states charge an extra annual fee on battery electric vehicles, and many also charge plug-in hybrids. The amounts and definitions vary by state. This guide uses the U.S. Department of Energy's Alternative Fuels Data Center (AFDC), the National Conference of State Legislatures' (NCSL) July 2026 overview, and state government sources. Figures were last checked November 11, 2026."
    }), "\n", _jsx(_components.p, {
      children: "Below you'll find the additional fee for every state and D.C., the highest and lowest amounts, the states with no current EV-specific fee, and changes already enacted for 2027 and later."
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Key findings",
      children: _jsxs("ul", {
        children: [_jsxs("li", {
          children: [_jsx("strong", {
            children: "41 states"
          }), " currently have an additional fee for battery electric vehicles. Nine states and D.C. have no current BEV fee; New Mexico's enacted fee begins in 2027."]
        }), _jsx("li", {
          children: "Not every fee is a flat amount. Some are adjusted each year, some depend on vehicle weight, and Minnesota's depends on the vehicle's price."
        }), _jsx("li", {
          children: "Some states use broad definitions that include plug-in hybrids, while others limit the fee to zero-emission or battery-only vehicles. California, New Jersey, South Dakota, and Texas list a BEV fee but no PHEV fee."
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Several fees are rising soon."
          }), " New Mexico starts charging $70 for BEVs and $35 for PHEVs in 2027. Tennessee and New Jersey also have scheduled increases."]
        })]
      })
    }), "\n", _jsx("a", {
      id: "what-it-measures"
    }), "\n", _jsx(_components.h2, {
      id: "what-this-table-measures",
      children: "What this table measures"
    }), "\n", _jsx(_components.p, {
      children: "The amounts below are extra, EV-related fees. They are not the total cost of registering a vehicle. Standard registration fees, title fees, local charges, and sales or excise taxes may apply separately. The BEV and PHEV columns follow each state's legal definitions, which do not always match everyday vehicle labels."
    }), "\n", _jsx(_components.p, {
      children: "Two terms are used throughout:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Battery electric vehicle (BEV):"
        }), " runs entirely on electricity."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Plug-in hybrid (PHEV):"
        }), " runs on electricity and a gasoline engine."]
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["The main table lists the ", _jsx(_components.strong, {
        children: "recurring annual EV-related fee"
      }), ", shown as an annual amount where a state charges every two years. Standard registration charges and one-time fees are not included. Where a state's definition or fee structure does not map cleanly to BEV and PHEV categories, the note explains the limitation. Amounts are representative passenger-vehicle fees unless a note says otherwise."]
    }), "\n", _jsx("a", {
      id: "fees-by-state"
    }), "\n", _jsx(_components.h2, {
      id: "ev-registration-fees-by-state",
      children: "EV registration fees by state"
    }), "\n", _jsxs(_components.p, {
      children: ["\"Fee type\" shows how the amount works: ", _jsx(_components.strong, {
        children: "Flat"
      }), " (one amount), ", _jsx(_components.strong, {
        children: "Indexed"
      }), " (adjusted over time by a formula or index), ", _jsx(_components.strong, {
        children: "Variable"
      }), " (depends on weight, price, or similar), or ", _jsx(_components.strong, {
        children: "Per-mile option"
      }), " (the state offers a mileage-based alternative)."]
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"BEV fee\", \"align\": \"right\" },\r\n{ \"label\": \"PHEV fee\", \"align\": \"right\" },\r\n{ \"label\": \"Fee type\" },\r\n{ \"label\": \"Notes\" }\r\n],\r\n\"rows\": [\r\n[\"Alabama\", \"$203\", \"$103\", \"Flat\", \"Both fees increase by $3 every four years from July 2027.\"],\r\n[\"Alaska\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Arizona\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Arkansas\", \"$200\", \"$100\", \"Flat\", \"\"],\r\n[\"California\", \"$121\", \"$0\", \"Indexed\", \"Annual fee for model year 2020+ zero-emission vehicles. PHEVs excluded.\"],\r\n[\"Colorado\", \"$89.05\", \"$76.05\", \"Indexed\", \"Includes $63.05 registration fee plus 2026-27 road-use fees of $26 (BEV) and $13 (PHEV). Fees increase through 2031-32.\"],\r\n[\"Connecticut\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Delaware\", \"$110\", \"$85\", \"Variable\", \"Based on weight; shown for vehicles under 6,000 lbs.\"],\r\n[\"Florida\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Georgia\", \"$238.59\", \"$238.59\", \"Indexed\", \"2026 non-commercial alternative-fuel fee. PHEVs require an alternative-fuel plate. Commercial vehicles pay $357.98; plate charges may apply.\"],\r\n[\"Hawaii\", \"$50\", \"$0\", \"Per-mile option\", \"BEV owners may choose $8 per 1,000 miles, capped at $50, or the flat fee. PHEVs are excluded. Mandatory mileage-based system begins July 2028.\"],\r\n[\"Idaho\", \"$140\", \"$75\", \"Flat\", \"\"],\r\n[\"Illinois\", \"$100\", \"$0\", \"Flat\", \"Applies to vehicles powered solely by electricity; PHEVs excluded.\"],\r\n[\"Indiana\", \"$242\", \"$81\", \"Indexed\", \"Annual indexed BEV and hybrid fees.\"],\r\n[\"Iowa\", \"$130\", \"$65\", \"Flat\", \"\"],\r\n[\"Kansas\", \"$135\", \"$70\", \"Flat\", \"Amounts above the $30 base registration fee; total fees are $165 and $100.\"],\r\n[\"Kentucky\", \"$126\", \"$126\", \"Indexed\", \"Same fee for plug-in vehicles; adjusted annually.\"],\r\n[\"Louisiana\", \"$110\", \"$60\", \"Flat\", \"\"],\r\n[\"Maine\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Maryland\", \"$125\", \"$100\", \"Flat\", \"\"],\r\n[\"Massachusetts\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"Michigan\", \"$267\", \"$113\", \"Indexed\", \"For vehicles up to 8,000 lbs. Heavier vehicles pay $367 (BEV) or $183 (PHEV).\"],\r\n[\"Minnesota\", \"$150\", \"$75\", \"Variable\", \"Price-based since January 2026. Minimums fall to $100 and $50 in July 2027.\"],\r\n[\"Mississippi\", \"$150\", \"$75\", \"Indexed\", \"Adjusted annually for inflation.\"],\r\n[\"Missouri\", \"$150\", \"$75\", \"Flat\", \"Annual fuel decal fees for EVs and plug-in hybrids.\"],\r\n[\"Montana\", \"$130\", \"$70\", \"Variable\", \"Based on weight; shown for vehicles under 6,000 lbs. Private-owner fees fall 30% in July 2028.\"],\r\n[\"Nebraska\", \"$150\", \"$75\", \"Flat\", \"\"],\r\n[\"Nevada\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"New Hampshire\", \"$100\", \"$50\", \"Flat\", \"\"],\r\n[\"New Jersey\", \"$270\", \"$0\", \"Flat\", \"ZEVs only; PHEVs excluded. Rises to $280 in July 2027 and $290 in July 2028.\"],\r\n[\"New Mexico\", \"$0\", \"$0\", \"None\", \"No fee in 2026. From January 2027: $70 (BEV) and $35 (PHEV), increasing in 2028 and 2029.\"],\r\n[\"New York\", \"$0\", \"$0\", \"None\", \"No EV fee.\"],\r\n[\"North Carolina\", \"$214.50\", \"$107.25\", \"Flat\", \"Paid at first registration and each renewal.\"],\r\n[\"North Dakota\", \"$120\", \"$50\", \"Flat\", \"\"],\r\n[\"Ohio\", \"$200\", \"$150\", \"Flat\", \"\"],\r\n[\"Oklahoma\", \"$110\", \"$82\", \"Variable\", \"Based on weight; shown for vehicles up to 6,000 lbs.\"],\r\n[\"Oregon\", \"$120\", \"$40\", \"Variable\", \"Annualized additional amounts for BEVs and qualifying PHEVs rated at least 40 MPG. PHEV amount depends on MPG; OReGO participation may change the amount. New rules from 2028.\"],\r\n[\"Pennsylvania\", \"$250\", \"$62.50\", \"Flat\", \"2026 rates; PHEV fee is one-quarter of the BEV fee.\"],\r\n[\"Rhode Island\", \"$200\", \"$100\", \"Flat\", \"New in 2026.\"],\r\n[\"South Carolina\", \"$60\", \"$30\", \"Flat\", \"Billed every two years: $120 (BEV) and $60 (hybrid). Annual equivalents shown.\"],\r\n[\"South Dakota\", \"$100\", \"$0\", \"Flat\", \"2026 fee for qualifying non-commercial BEVs propelled solely by an electric motor; PHEVs excluded.\"],\r\n[\"Tennessee\", \"$200\", \"$100\", \"Flat\", \"BEV fee rises to $274 in 2027, then adjusts for inflation from 2028.\"],\r\n[\"Texas\", \"$200\", \"$0\", \"Flat\", \"BEVs only. First registration costs $400.\"],\r\n[\"Utah\", \"$180\", \"$64\", \"Per-mile option\", \"2026 fees. BEV mileage-program cap rises to $240 in January 2027.\"],\r\n[\"Vermont\", \"$89\", \"$44.50\", \"Flat\", \"Biennial option costs twice the annual fee. Mileage-based BEV fee begins January 2027.\"],\r\n[\"Virginia\", \"$135.63\", \"Varies\", \"Per-mile option\", \"2026-27 BEV Highway Use Fee. PHEV fee varies according to combined fuel economy.\"],\r\n[\"Washington\", \"$280.50\", \"$280.50\", \"Flat\", \"Applies to BEVs and qualifying PHEVs with at least 30 miles of electric range. Includes indexed registration, electrification and other applicable fees.\"],\r\n[\"West Virginia\", \"$200\", \"$100\", \"Flat\", \"\"],\r\n[\"Wisconsin\", \"$175\", \"$75\", \"Flat\", \"\"],\r\n[\"Wyoming\", \"$100\", \"$50\", \"Flat\", \"2026 fees for BEVs and plug-in vehicles; statutory definition excludes hybrids.\"],\r\n[\"Washington, D.C.\", \"$0\", \"$0\", \"None\", \"No EV fee.\"]\r\n],\r\n\"caption\": \"Annual additional EV registration fees for 2026, unless otherwise noted. Standard registration fees are excluded. Oregon amounts are annualized; Virginia PHEV fee varies by fuel economy.\"\r\n}"
    }), "\n", _jsx("a", {
      id: "how-to-read"
    }), "\n", _jsx(_components.h2, {
      id: "how-to-read-the-table",
      children: "How to read the table"
    }), "\n", _jsx(_components.p, {
      children: "A few entries aren't directly comparable with the rest:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Texas"
        }), " charges $400 when a vehicle is first registered and $200 at renewal. The table shows the $200 recurring fee."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Georgia"
        }), " uses an indexed alternative-fuel vehicle fee. The $238.59 shown is the non-commercial annual fee; commercial vehicles pay a different amount, and plate-related charges may apply."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Weight-based states"
        }), " (Delaware, Michigan, Montana, Nebraska, and Oklahoma) show the passenger/lightest class where a single figure is shown. Heavier or commercial vehicles can pay more."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Minnesota's"
        }), " fee depends on vehicle price, and the amounts shown are the minimums."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Kansas"
        }), " lists total annual registration fees of $165 for BEVs and $100 for PHEVs. The table shows the amount above the $30 base registration fee: $135 and $70."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "South Carolina"
        }), " charges every two years, so the table shows the yearly equivalent for both BEVs and PHEVs."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Per-mile programs"
        }), " in Hawaii, Oregon, Utah, Vermont, and Virginia provide mileage-based alternatives or are scheduled to replace the flat fee."]
      }), "\n"]
    }), "\n", _jsx("a", {
      id: "highest-lowest"
    }), "\n", _jsx(_components.h2, {
      id: "highest-and-lowest-ev-fees",
      children: "Highest and lowest EV fees"
    }), "\n", _jsx(_components.p, {
      children: _jsx(_components.strong, {
        children: "Highest BEV fees shown for 2026"
      })
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "New Jersey: $270"
      }), "\n", _jsx(_components.li, {
        children: "Michigan: $267 (vehicles up to 8,000 lbs)"
      }), "\n", _jsx(_components.li, {
        children: "Pennsylvania: $250"
      }), "\n", _jsx(_components.li, {
        children: "Indiana: $242"
      }), "\n", _jsx(_components.li, {
        children: "Georgia: $238.59 (non-commercial vehicles)"
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Washington follows at $225, and North Carolina at $214.50. Weight, vehicle class, and indexed adjustments can change the amount for an individual vehicle."
    }), "\n", _jsx(_components.p, {
      children: _jsx(_components.strong, {
        children: "Lowest BEV fees (among states that charge one)"
      })
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Hawaii: $50"
      }), "\n", _jsx(_components.li, {
        children: "South Carolina: $60 a year (annual equivalent)"
      }), "\n", _jsx(_components.li, {
        children: "Vermont: $89"
      }), "\n", _jsx(_components.li, {
        children: "Colorado: $89.05"
      }), "\n", _jsx(_components.li, {
        children: "A tie at $100: Illinois, New Hampshire, South Dakota, and Wyoming"
      }), "\n"]
    }), "\n", _jsx("a", {
      id: "no-fee"
    }), "\n", _jsx(_components.h2, {
      id: "states-with-no-additional-ev-fee",
      children: "States with no additional EV fee"
    }), "\n", _jsx(_components.p, {
      children: "Nine states have no current additional BEV registration fee in 2026, and neither does D.C.:"
    }), "\n", _jsx(_components.p, {
      children: "Alaska, Arizona, Connecticut, Florida, Maine, Massachusetts, Nevada, New Mexico, and New York."
    }), "\n", _jsx(_components.p, {
      children: "New Mexico is different from the other eight: its fee has already been enacted and starts on January 1, 2027. NCSL's July 2026 overview includes New Mexico in its list of states with a special fee because the future charge is now law."
    }), "\n", _jsx(_components.p, {
      children: "\"$0\" here means no current additional EV-specific fee in the sources we checked. Standard registration fees and other vehicle taxes still apply in these states, and some states charge other EV-related taxes, such as on public charging."
    }), "\n", _jsx("a", {
      id: "changes"
    }), "\n", _jsx(_components.h2, {
      id: "scheduled-changes",
      children: "Scheduled changes"
    }), "\n", _jsx(_components.p, {
      children: "Several fees are already set to change:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Alabama:"
        }), " both fees rise by $3 on July 1, 2027, and every four years after that."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Tennessee:"
        }), " the BEV fee goes from $200 to $274 in 2027. It is then adjusted for inflation from 2028; the hybrid fee is $100 and also becomes inflation-adjusted from 2028."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "New Jersey:"
        }), " the ZEV fee is $270 for July 1, 2026 through June 30, 2027, $280 for July 1, 2027 through June 30, 2028, and $290 from July 1, 2028."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Minnesota:"
        }), " the minimum fees drop to $100 (BEV) and $50 (PHEV) on July 1, 2027."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Hawaii:"
        }), " the flat fee ends June 30, 2028, when participation in the mileage-based road-use charge becomes mandatory."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Montana:"
        }), " private owners get a 30% cut in the BEV fee starting July 1, 2028."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Colorado:"
        }), " the road usage equalization fee rises each fiscal year from July 1, 2027 through July 1, 2031, after which it is adjusted for inflation."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "New Mexico:"
        }), " a new fee starts January 1, 2027: $70 for BEVs and $35 for PHEVs, increasing in 2028 and 2029."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Utah:"
        }), " the road usage charge's annual cap rises to $240 on January 1, 2027."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Vermont:"
        }), " from January 1, 2027, the mileage-based user fee replaces the $89 annual BEV registration fee. The rate is 1.4 cents per mile, capped at $178."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Oregon:"
        }), " a new two-year registration and road-use-charge structure is scheduled to begin in 2028 for EVs and qualifying hybrids."]
      }), "\n"]
    }), "\n", _jsx("a", {
      id: "per-mile"
    }), "\n", _jsx(_components.h2, {
      id: "per-mile-alternatives",
      children: "Per-mile alternatives"
    }), "\n", _jsx(_components.p, {
      children: "Five states offer or are moving to a mileage-based option in place of the annual flat fee:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Hawaii:"
        }), " 0.8 cent per mile, up to $50 a year."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Oregon:"
        }), " 2 cents per mile through the OReGO program. BEV owners who enroll skip the extra registration fee."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Utah:"
        }), " the state's road usage charge program is 1.25 cents per mile in 2026, up to $180 a year."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Vermont:"
        }), " from January 1, 2027, BEV drivers pay 1.4 cents per mile, up to $178, or choose the flat maximum without mileage reporting."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Virginia:"
        }), " a per-mile option exists as an alternative to the highway-use fee."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Details like enrollment steps and tracking method vary by state, so check with the state agency before choosing."
    }), "\n", _jsx("a", {
      id: "charging-taxes"
    }), "\n", _jsx(_components.h2, {
      id: "taxes-on-public-charging",
      children: "Taxes on public charging"
    }), "\n", _jsx(_components.p, {
      children: "Some states also tax electricity sold at public chargers, separate from the registration fee:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Iowa:"
        }), " $0.026 per kilowatt-hour at non-residential locations."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Kentucky:"
        }), " an excise tax and a surtax, each $0.032 per kilowatt-hour in 2025."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Oklahoma, Wisconsin, and Montana:"
        }), " $0.03 per kilowatt-hour at public chargers. Montana's applies to chargers over 25 kilowatts."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Utah:"
        }), " 12.5% of the retail sale price."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Georgia and Minnesota:"
        }), " new taxes start January 1, 2027 (Georgia) and July 1, 2027 (Minnesota, $0.05 per kilowatt-hour)."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Nebraska:"
        }), " $0.03 per kilowatt-hour starting January 1, 2028."]
      }), "\n"]
    }), "\n", _jsx("a", {
      id: "why"
    }), "\n", _jsx(_components.h2, {
      id: "why-states-charge-these-fees",
      children: "Why states charge these fees"
    }), "\n", _jsx(_components.p, {
      children: "Many states fund roads partly through fuel taxes, which electric vehicle drivers don't pay at the pump. Annual EV fees are one way states collect road funding from those drivers."
    }), "\n", _jsxs(_components.p, {
      children: ["To see how fuel taxes work, read our guide to ", _jsx(_components.a, {
        href: "/blog/how-state-gas-taxes-work",
        children: "how state gas taxes work"
      }), " and see which states recently changed their rates in ", _jsx(_components.a, {
        href: "/blog/gas-tax-changes-by-state-2026",
        children: "Gas Tax Changes by State in 2026"
      }), "."]
    }), "\n", _jsx("a", {
      id: "incentives"
    }), "\n", _jsx(_components.h2, {
      id: "purchase-incentives",
      children: "Purchase incentives"
    }), "\n", _jsx(_components.p, {
      children: "This article covers fees, not incentives, because incentive programs change often. According to the AFDC federal laws and incentives database, the federal tax credits for new, used, and commercial EVs ended for vehicles acquired after September 30, 2025. Some states still offer rebates, credits, or sales tax exemptions, but many have closed or run out of money. Check your state's program page for what's open now."
    }), "\n", _jsx("a", {
      id: "quick-answers"
    }), "\n", _jsx(FaqAccordion, {
      title: "Quick answers",
      data: "[\r\n{\r\n\"question\": \"Which states charge the highest EV registration fee?\",\r\n\"answer\": \"The highest 2026 BEV amounts shown are New Jersey ($270), Michigan ($267 for vehicles up to 8,000 lbs), Pennsylvania ($250), Indiana ($242), and Georgia ($238.59 for non-commercial vehicles). Indexed fees and vehicle weight can change the amount.\"\r\n},\r\n{\r\n\"question\": \"Which states have no current EV fee?\",\r\n\"answer\": \"Alaska, Arizona, Connecticut, Florida, Maine, Massachusetts, Nevada, New Mexico, and New York, plus D.C., have no current additional BEV fee in 2026. New Mexico\\u0027s enacted fee starts in 2027.\"\r\n},\r\n{\r\n\"question\": \"Do plug-in hybrids pay the same fee?\",\r\n\"answer\": \"Usually not. The amount depends on each state\\u0027s definition. Some states include PHEVs in a broader EV or alternative-fuel category; others charge a lower PHEV amount or no separate PHEV fee. Check the Notes column for states where the legal category matters.\"\r\n},\r\n{\r\n\"question\": \"Is the EV fee paid every year?\",\r\n\"answer\": \"Most fees are annual. A few are charged every two years, including South Carolina, and some states charge more at first registration. Texas, for example, charges $400.\"\r\n},\r\n{\r\n\"question\": \"Are EV fees on top of regular registration fees?\",\r\n\"answer\": \"In most states, yes. The fees in the table are EV-specific. Standard registration, title, and local fees may apply separately, so check your state\\u0027s motor vehicle agency for the full cost.\"\r\n},\r\n{\r\n\"question\": \"Can I pay per mile instead?\",\r\n\"answer\": \"Hawaii, Oregon, Utah, and Virginia offer mileage-based options. Vermont\\u0027s mileage-based fee replaces the flat BEV fee starting January 1, 2027.\"\r\n}\r\n]"
    }), "\n", _jsx("a", {
      id: "methodology"
    }), "\n", _jsx(_components.h2, {
      id: "methodology-and-sources",
      children: "Methodology and sources"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Primary database:"
        }), " U.S. Department of Energy, ", _jsx(_components.a, {
          href: "https://afdc.energy.gov/laws/state",
          children: "Alternative Fuels Data Center (AFDC), State Laws and Incentives"
        }), ", downloaded November 2026."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "National comparison:"
        }), " National Conference of State Legislatures, ", _jsx(_components.a, {
          href: "https://www.ncsl.org/transportation/special-registration-fees-for-electric-and-hybrid-vehicles",
          children: "Special Registration Fees for Electric and Hybrid Vehicles"
        }), ", updated July 7, 2026. NCSL's overview links to the relevant state statutes and motor vehicle agencies."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "State-level checks:"
        }), " We used state government sources linked by NCSL where available, including the ", _jsx(_components.a, {
          href: "https://www.dmv.ca.gov/portal/vehicle-registration/registration-fees/",
          children: "California DMV"
        }), ", ", _jsx(_components.a, {
          href: "https://dmv.colorado.gov/taxes-and-fees",
          children: "Colorado Department of Revenue"
        }), ", ", _jsx(_components.a, {
          href: "https://dor.georgia.gov/motor-vehicles/vehicle-registration-license-plates/motor-vehicles-fees-and-penalties",
          children: "Georgia Department of Revenue"
        }), ", and ", _jsx(_components.a, {
          href: "https://www.in.gov/bmv/fees-taxes/vehicle-registration-fees-and-taxes/",
          children: "Indiana BMV"
        }), ", plus the state statutes and enacted bills cited in NCSL's table for New Mexico, South Dakota, Utah, Vermont, Washington, and Wyoming."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "AFDC data limitations:"
        }), " AFDC notes that records may be updated after legislative sessions and advises users to confirm whether a law is still applicable with the appropriate state authority. We use the NCSL July 2026 overview to identify newer enacted changes and state-level sources to resolve current amounts where available."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Last verified:"
        }), " November 11, 2026."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Recurring fees only:"
        }), " the main table lists the annual recurring fee. One-time charges at initial registration and other extra charges appear in the Notes column."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Fee types:"
        }), " \"Flat\" means one amount. \"Indexed\" means the amount is adjusted over time by a formula or index. \"Variable\" means it depends on weight, price, or similar. \"Per-mile option\" means the state offers a mileage alternative."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Updates:"
        }), " state fees change often, so we plan to review this page each year and after major legislative or administrative changes."]
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["For more on how we collect and check data, see our ", _jsx(_components.a, {
        href: "/editorial-policy",
        children: "editorial policy"
      }), "."]
    }), "\n", _jsx(_components.h2, {
      id: "related",
      children: "Related"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "/blog/how-state-gas-taxes-work",
          children: "How State Gas Taxes Work: Flat, Variable, and Indexed Rates"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "/blog/gas-tax-changes-by-state-2026",
          children: "Gas Tax Changes by State in 2026: Which States Raised or Lowered Fuel Taxes?"
        })
      }), "\n"]
    })]
  });
}
export default function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? _jsx(MDXLayout, {
    ...props,
    children: _jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + (component ? "component" : "object") + " `" + id + "` to be defined: you likely forgot to import, pass, or provide it.");
}
