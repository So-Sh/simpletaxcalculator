import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    li: "li",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  }, {Callout, DataTable, ExampleBlock, FaqAccordion, HeroStat, KeyFindings, SoftCTA, TableOfContents} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!DataTable) _missingMdxReference("DataTable", true);
  if (!ExampleBlock) _missingMdxReference("ExampleBlock", true);
  if (!FaqAccordion) _missingMdxReference("FaqAccordion", true);
  if (!HeroStat) _missingMdxReference("HeroStat", true);
  if (!KeyFindings) _missingMdxReference("KeyFindings", true);
  if (!SoftCTA) _missingMdxReference("SoftCTA", true);
  if (!TableOfContents) _missingMdxReference("TableOfContents", true);
  return _jsxs(_Fragment, {
    children: [_jsx(TableOfContents, {
      data: "[\r\n{ \"label\": \"27 states changed their gas tax\", \"href\": \"#headline\" },\r\n{ \"label\": \"How we checked the numbers\", \"href\": \"#what-we-looked-at\" },\r\n{ \"label\": \"Why gas tax numbers differ across websites\", \"href\": \"#why-numbers-differ\" },\r\n{ \"label\": \"Where gas taxes rose the fastest\", \"href\": \"#fastest\" },\r\n{ \"label\": \"Two states nobody was talking about\", \"href\": \"#overlooked\" },\r\n{ \"label\": \"Where gas taxes fell\", \"href\": \"#slowest\" },\r\n{ \"label\": \"Highest and lowest gas taxes in 2026\", \"href\": \"#rankings\" },\r\n{ \"label\": \"What this means for drivers\", \"href\": \"#what-this-means\" },\r\n{ \"label\": \"Common questions\", \"href\": \"#faq\" }\r\n]"
    }), "\n", _jsx("a", {
      id: "headline"
    }), "\n", _jsx(_components.p, {
      children: "Between January 2025 and January 2026, 27 states and Washington, D.C. changed how much gas tax drivers pay at the pump. Twenty-four states left their rates alone. Most of these changes were small enough that drivers probably never noticed. A few states made moves big enough to matter."
    }), "\n", _jsx(_components.p, {
      children: "Washington had the largest increase in the country, up 6.2 cents per gallon. Michigan came in second at 5.6 cents. New Jersey was third at 4.2 cents. On the other end, Kentucky had the largest decrease, down 1.4 cents."
    }), "\n", _jsx(_components.p, {
      children: "Those three states got most of the attention when this data came out. But when we went back through the full table state by state, two other states posted increases just as large, and neither one made headlines. More on that below."
    }), "\n", _jsx(HeroStat, {
      label: "States that changed their gas tax",
      value: "27",
      subtext: "27 states and D.C. changed their total gas tax between January 2025 and January 2026. 24 states held steady."
    }), "\n", _jsx(KeyFindings, {
      data: "[\r\n\"Washington had the largest gas tax increase in the country at +6.2 cents per gallon, driven almost entirely by a straight excise tax hike.\",\r\n\"Michigan (+5.6 cents) and New Jersey (+4.2 cents) had the next-largest increases.\",\r\n\"Mississippi and Rhode Island each rose 3.0 cents, a bigger jump than most states that made the news.\",\r\n\"Kentucky had the largest decrease at -1.4 cents, driven by an automatic pricing formula rather than a new law.\",\r\n\"The average state gas tax rose from 32.65 cents to 33.27 cents per gallon.\"\r\n]"
    }), "\n", _jsx("a", {
      id: "what-we-looked-at"
    }), "\n", _jsx(_components.h2, {
      id: "how-we-checked-the-numbers",
      children: "How we checked the numbers"
    }), "\n", _jsx(_components.p, {
      children: "We used the U.S. Energy Information Administration's state motor fuel tax tables. This piece compares the January 2025 table to the January 2026 table, which the EIA revised in March 2026."
    }), "\n", _jsx(_components.p, {
      children: "Every change in this article was calculated straight from those published tables, not from news summaries about them. That matters, because at least one state's own figures were corrected after they were first reported, and we wanted to work from the final numbers."
    }), "\n", _jsx(_components.p, {
      children: "We measured what the EIA calls the Total State gasoline tax. This includes the excise tax plus other charges the state adds on: inspection fees, environmental fees, and sales-tax-equivalent charges. We left out the federal gas tax of 18.4 cents per gallon, since it is the same in every state and doesn't explain why one state costs more than another at the pump."
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Data Source:"
      }), " This analysis uses the ", _jsx(_components.a, {
        href: "https://www.eia.gov",
        children: "Federal and State Motor Fuels Taxes"
      }), " tables published by the U.S. Energy Information Administration, comparing the January 2025 edition to the January 2026 edition (revised March 2026)."]
    }), "\n", _jsxs(Callout, {
      type: "info",
      title: "What this analysis does not measure",
      children: [_jsx("p", {
        children: "This piece looks at state-level gas tax only. It does not cover:"
      }), _jsxs("ul", {
        children: [_jsx("li", {
          children: "county or city fuel taxes, where they apply"
        }), _jsx("li", {
          children: "the federal gas tax, which is fixed at 18.4 cents per gallon in every state"
        }), _jsx("li", {
          children: "diesel tax rates, except where noted for comparison"
        }), _jsx("li", {
          children: "day-to-day changes in the price of crude oil or retail gas"
        })]
      }), _jsx("p", {
        children: "Your total price at the pump depends on a lot more than the tax rate. This article is about the tax portion only."
      })]
    }), "\n", _jsx("a", {
      id: "why-numbers-differ"
    }), "\n", _jsx(_components.h2, {
      id: "why-gas-tax-numbers-differ-across-websites",
      children: "Why gas tax numbers differ across websites"
    }), "\n", _jsx(_components.p, {
      children: "If you've ever looked up your state's gas tax on two different sites and gotten two different answers, this is usually why. Some sites report only the excise tax. Others, including this analysis, report the Total State tax, which includes every mandatory state charge on a gallon of gas."
    }), "\n", _jsx(_components.p, {
      children: "The gap between those two numbers can be small or it can be large, depending on the state."
    }), "\n", _jsx(DataTable, {
      caption: "Excise tax vs. Total State tax, gasoline, January 2026",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Excise Tax\", \"align\": \"right\" },\r\n{ \"label\": \"Total State Tax\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"New Jersey\", \"10.5¢\", \"49.2¢\"],\r\n[\"California\", \"61.2¢\", \"70.9¢\"],\r\n[\"Texas\", \"20.0¢\", \"20.0¢\"],\r\n[\"Connecticut\", \"25.0¢\", \"25.0¢\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "New Jersey is the clearest example. Its excise tax is only 10.5 cents, one of the lowest in the country. But its Total State tax is 49.2 cents, because most of what New Jersey charges comes from a separate fee called the Petroleum Products Gross Receipts Tax, not the excise tax itself. A site that reports only the excise number would make New Jersey look like a low-tax state. It isn't."
    }), "\n", _jsx(_components.p, {
      children: "Texas and Connecticut, on the other hand, don't add much on top of their excise tax, so both numbers land close together."
    }), "\n", _jsx("a", {
      id: "fastest"
    }), "\n", _jsx(_components.h2, {
      id: "where-gas-taxes-rose-the-fastest",
      children: "Where gas taxes rose the fastest"
    }), "\n", _jsx(DataTable, {
      highlightFirstRow: true,
      caption: "Largest gas tax increases, January 2025 to January 2026",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Jan 2025\", \"align\": \"right\" },\r\n{ \"label\": \"Jan 2026\", \"align\": \"right\" },\r\n{ \"label\": \"Change\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Washington\", \"52.8¢\", \"59.0¢\", \"+6.2¢\"],\r\n[\"Michigan\", \"47.8¢\", \"53.4¢\", \"+5.6¢\"],\r\n[\"New Jersey\", \"45.0¢\", \"49.2¢\", \"+4.2¢\"],\r\n[\"Mississippi\", \"18.4¢\", \"21.4¢\", \"+3.0¢\"],\r\n[\"Rhode Island\", \"38.1¢\", \"41.1¢\", \"+3.0¢\"],\r\n[\"Missouri\", \"27.5¢\", \"30.0¢\", \"+2.5¢\"],\r\n[\"Nebraska\", \"31.3¢\", \"32.7¢\", \"+1.4¢\"],\r\n[\"Virginia\", \"40.4¢\", \"41.6¢\", \"+1.2¢\"],\r\n[\"California\", \"69.8¢\", \"70.9¢\", \"+1.1¢\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Washington's increase is almost entirely a straight tax hike, not a pile of small fees. The state's own excise tax went from 49.4 cents to 55.4 cents, a 6-cent jump on its own. The handful of smaller charges Washington also collects, like its Hazardous Substance Tax and Oil Spill fees, barely moved. If you see a source blaming Washington's jump on a mix of fees, that's not quite right. It was mostly one line item."
    }), "\n", _jsx(_components.p, {
      children: "Michigan's story is different. The state ended its old prepaid sales tax on fuel starting January 1, 2026, and raised the excise tax to make up for it and then some. Michigan's Total State gas tax went from 47.8 cents to 53.4 cents."
    }), "\n", _jsxs(_components.p, {
      children: ["New Jersey's increase came from its quarterly-adjusted Petroleum Products Gross Receipts Tax, which moved from 34.4 cents to 38.6 cents on gasoline. That single tax now makes up most of what New Jersey charges on a gallon of gas, more than three times its actual excise tax. You can check your own state's ", _jsx(_components.a, {
        href: "/gas-tax",
        children: "gas tax rate"
      }), " or look up ", _jsx(_components.a, {
        href: "/new-jersey/gas-tax",
        children: "New Jersey's page directly"
      }), " for the full breakdown."]
    }), "\n", _jsx("a", {
      id: "overlooked"
    }), "\n", _jsx(_components.h2, {
      id: "two-states-nobody-was-talking-about",
      children: "Two states nobody was talking about"
    }), "\n", _jsx(_components.p, {
      children: "Here's something we didn't expect to find. Mississippi and Rhode Island each raised their gas tax by exactly 3.0 cents per gallon, the same size jump as several states that made national news. Neither one got much coverage."
    }), "\n", _jsx(_components.p, {
      children: "Mississippi's Total State tax went from 18.4 cents to 21.4 cents, driven by a straight excise tax increase from 18.0 cents to 21.0 cents. Rhode Island's went from 38.1 cents to 41.1 cents, on an identical excise increase from 37.0 cents to 40.0 cents."
    }), "\n", _jsxs(_components.p, {
      children: ["Put another way: if you only followed headlines about Washington, Michigan, and New Jersey, you'd have missed two states where drivers are paying the same extra 3 cents a gallon. Neither state has the population or media market of the states above them, which is likely why their increases went mostly unnoticed. You can check the ", _jsx(_components.a, {
        href: "/mississippi/gas-tax",
        children: "Mississippi gas tax page"
      }), " or the ", _jsx(_components.a, {
        href: "/rhode-island/gas-tax",
        children: "Rhode Island gas tax page"
      }), " for current rates."]
    }), "\n", _jsx("a", {
      id: "slowest"
    }), "\n", _jsx(_components.h2, {
      id: "where-gas-taxes-fell",
      children: "Where gas taxes fell"
    }), "\n", _jsx(_components.p, {
      children: "Seven states lowered their gas tax between January 2025 and January 2026."
    }), "\n", _jsx(DataTable, {
      caption: "Gas tax decreases, January 2025 to January 2026",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Jan 2025\", \"align\": \"right\" },\r\n{ \"label\": \"Jan 2026\", \"align\": \"right\" },\r\n{ \"label\": \"Change\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Kentucky\", \"27.8¢\", \"26.4¢\", \"-1.4¢\"],\r\n[\"New York\", \"24.9¢\", \"24.2¢\", \"-0.7¢\"],\r\n[\"Utah\", \"39.2¢\", \"38.6¢\", \"-0.6¢\"],\r\n[\"Vermont\", \"31.7¢\", \"31.5¢\", \"-0.2¢\"],\r\n[\"Maryland\", \"46.3¢\", \"46.2¢\", \"-0.1¢\"],\r\n[\"New Hampshire\", \"23.8¢\", \"23.8¢\", \"-0.1¢\"],\r\n[\"Kansas\", \"25.0¢\", \"25.0¢\", \"-0.0¢\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Most of these decreases weren't the result of a new law. They came from formulas already written into state tax code. Kentucky adjusts its rate every year based on the average wholesale price of fuel, so when wholesale prices drop, the tax follows. New York does something similar with its Petroleum Business Tax, which adjusts automatically each January."
    }), "\n", _jsx(_components.p, {
      children: "That's worth knowing, because it means a falling gas tax in one of these states doesn't necessarily reflect a policy choice. It's closer to a built-in thermostat than a decision made by lawmakers."
    }), "\n", _jsx("a", {
      id: "rankings"
    }), "\n", _jsx(_components.h2, {
      id: "highest-and-lowest-gas-taxes-in-2026",
      children: "Highest and lowest gas taxes in 2026"
    }), "\n", _jsx(DataTable, {
      caption: "Highest Total State gas taxes, January 2026",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Rank\", \"align\": \"right\" },\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Total State Tax\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"1\", \"California\", \"70.9¢\"],\r\n[\"2\", \"Illinois\", \"66.4¢\"],\r\n[\"3\", \"Washington\", \"59.0¢\"],\r\n[\"4\", \"Pennsylvania\", \"58.7¢\"],\r\n[\"5\", \"Indiana\", \"53.5¢\"],\r\n[\"6\", \"Michigan\", \"53.4¢\"],\r\n[\"7\", \"New Jersey\", \"49.2¢\"],\r\n[\"8\", \"Maryland\", \"46.2¢\"],\r\n[\"9\", \"Virginia\", \"41.6¢\"],\r\n[\"10\", \"North Carolina\", \"41.3¢\"]\r\n]\r\n}"
    }), "\n", _jsx(DataTable, {
      caption: "Lowest Total State gas taxes, January 2026",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Rank\", \"align\": \"right\" },\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Total State Tax\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"1\", \"Alaska\", \"9.0¢\"],\r\n[\"2\", \"Hawaii\", \"18.5¢\"],\r\n[\"3\", \"New Mexico\", \"18.9¢\"],\r\n[\"4\", \"Arizona\", \"19.0¢\"],\r\n[\"5\", \"Oklahoma\", \"20.0¢\"],\r\n[\"6\", \"Texas\", \"20.0¢\"],\r\n[\"7\", \"Louisiana\", \"20.9¢\"],\r\n[\"8\", \"Mississippi\", \"21.4¢\"],\r\n[\"9\", \"Delaware\", \"23.0¢\"],\r\n[\"10\", \"North Dakota\", \"23.0¢\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Mississippi shows up on both lists, which sounds like a contradiction but isn't. Its tax rose 3.0 cents this year, one of the biggest jumps in the country, but it started from such a low base that it's still one of the 10 cheapest states in the country to buy gas, tax-wise."
    }), "\n", _jsx(_components.p, {
      children: "Note that Arizona, not Arkansas, holds the fourth spot on the lowest-tax list. Arkansas's 25.0-cent rate is actually a bit above the middle of the pack once every state is lined up."
    }), "\n", _jsx("a", {
      id: "what-this-means"
    }), "\n", _jsx(_components.h2, {
      id: "what-this-means-for-drivers",
      children: "What this means for drivers"
    }), "\n", _jsx(_components.p, {
      children: "Small per-gallon changes add up over a year of driving."
    }), "\n", _jsxs(ExampleBlock, {
      label: "Washington's increase, in real terms",
      children: [_jsx(_components.p, {
        children: "Washington's 6.2-cent increase means:"
      }), _jsxs(_components.ul, {
        children: ["\n", _jsxs(_components.li, {
          children: ["About ", _jsx(_components.strong, {
            children: "93 cents more"
          }), " on a 15-gallon fill-up"]
        }), "\n", _jsxs(_components.li, {
          children: ["Roughly ", _jsx(_components.strong, {
            children: "$31 more per year"
          }), " for a driver who buys 500 gallons of gas annually"]
        }), "\n"]
      }), _jsx(_components.p, {
        children: "That's the tax portion only. It doesn't include any change in the retail price of gas itself."
      })]
    }), "\n", _jsxs(ExampleBlock, {
      label: "California vs. Alaska",
      children: [_jsx(_components.p, {
        children: "The tax gap between the highest and lowest states is large enough to notice at the pump."
      }), _jsx(_components.p, {
        children: "On a 15-gallon fill-up:"
      }), _jsxs(_components.ul, {
        children: ["\n", _jsxs(_components.li, {
          children: ["California: ", _jsx(_components.strong, {
            children: "$10.64"
          }), " in state gas tax"]
        }), "\n", _jsxs(_components.li, {
          children: ["Alaska: ", _jsx(_components.strong, {
            children: "$1.34"
          }), " in state gas tax"]
        }), "\n"]
      }), _jsx(_components.p, {
        children: "Over a year, on 500 gallons of gas:"
      }), _jsxs(_components.ul, {
        children: ["\n", _jsxs(_components.li, {
          children: ["California: ", _jsx(_components.strong, {
            children: "$354.60"
          })]
        }), "\n", _jsxs(_components.li, {
          children: ["Alaska: ", _jsx(_components.strong, {
            children: "$44.75"
          })]
        }), "\n"]
      }), _jsxs(_components.p, {
        children: ["A driver in California pays roughly ", _jsx(_components.strong, {
          children: "$310 more per year"
        }), " in state gas tax alone than a driver in Alaska, before counting anything else that affects the price of gas."]
      })]
    }), "\n", _jsxs(_components.p, {
      children: ["If you want to see where your own state lands, check the ", _jsx(_components.a, {
        href: "/gas-tax",
        children: "state-by-state gas tax rates"
      }), " or estimate your own annual cost with our ", _jsx(_components.a, {
        href: "/gas-tax",
        children: "Gas Tax Calculator"
      }), "."]
    }), "\n", _jsx("a", {
      id: "faq"
    }), "\n", _jsx(_components.h2, {
      id: "common-questions",
      children: "Common questions"
    }), "\n", _jsx(FaqAccordion, {
      data: "[\r\n{ \"question\": \"What is the federal gas tax rate?\", \"answer\": \"The federal gas tax is 18.4 cents per gallon on gasoline and 24.4 cents per gallon on diesel. It is the same in every state and has not changed for this comparison.\" },\r\n{ \"question\": \"Why do gas tax figures look different depending on the website?\", \"answer\": \"Some sites report only the statutory excise tax. Others report the Total State tax, which adds in fees like inspection charges, environmental fees, and sales-tax-equivalent charges. The gap between the two can be small or large depending on the state.\" },\r\n{ \"question\": \"Which state has the highest gas tax in 2026?\", \"answer\": \"California has the highest Total State gas tax at 70.9 cents per gallon, followed by Illinois and Washington.\" },\r\n{ \"question\": \"Which state has the lowest gas tax in 2026?\", \"answer\": \"Alaska has the lowest Total State gas tax at 9.0 cents per gallon, followed by Hawaii and New Mexico.\" },\r\n{ \"question\": \"Do gas taxes change automatically in some states?\", \"answer\": \"Yes. States like Kentucky and New York adjust their gas tax through a formula tied to wholesale fuel prices or inflation, so the rate can move up or down each year without a new law.\" }\r\n]"
    }), "\n", _jsx(SoftCTA, {
      heading: "See your state's gas tax rate",
      body: "Our Gas Tax Calculator covers every state, updated with the latest EIA figures, so you can estimate what fuel taxes actually cost you over a year.",
      buttonText: "Try the Gas Tax Calculator",
      buttonHref: "/gas-tax"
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
