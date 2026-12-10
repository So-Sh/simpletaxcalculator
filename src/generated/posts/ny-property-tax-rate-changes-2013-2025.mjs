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
  }, {Callout, DataTable, ExampleBlock, HeroStat, KeyFindings, SoftCTA, TableOfContents} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!DataTable) _missingMdxReference("DataTable", true);
  if (!ExampleBlock) _missingMdxReference("ExampleBlock", true);
  if (!HeroStat) _missingMdxReference("HeroStat", true);
  if (!KeyFindings) _missingMdxReference("KeyFindings", true);
  if (!SoftCTA) _missingMdxReference("SoftCTA", true);
  if (!TableOfContents) _missingMdxReference("TableOfContents", true);
  return _jsxs(_Fragment, {
    children: [_jsx(TableOfContents, {
      data: "[\r\n{ \"label\": \"The town where tax rates doubled\", \"href\": \"#dryden\" },\r\n{ \"label\": \"What we looked at\", \"href\": \"#what-we-looked-at\" },\r\n{ \"label\": \"Why raw percentages can mislead\", \"href\": \"#why-percentages-mislead\" },\r\n{ \"label\": \"Where tax rates rose fastest\", \"href\": \"#fastest\" },\r\n{ \"label\": \"Where tax rates barely moved\", \"href\": \"#slowest\" },\r\n{ \"label\": \"The reality check: dollar increases\", \"href\": \"#dollar-increases\" },\r\n{ \"label\": \"Does the size of the town matter?\", \"href\": \"#town-size\" },\r\n{ \"label\": \"What this means for you\", \"href\": \"#what-this-means\" }\r\n]"
    }), "\n", _jsx("a", {
      id: "dryden"
    }), "\n", _jsx(_components.p, {
      children: "In the town of Dryden, in Tompkins County, the property tax rate more than doubled between 2013 and 2025. It rose from $3.17 to $6.49 per $1,000 of home value, a 104.7% increase, the largest of any town in New York State. Dryden is home to about 13,700 people, making it a real, sizable place, not some tiny outlier."
    }), "\n", _jsx(_components.p, {
      children: "Dryden is not alone. A handful of other towns saw similarly steep increases. Others, even nearby ones, barely changed at all. We looked at 12 years of New York State tax data to find out where, and why a number like \"104.7% increase\" can be misleading if you don't look closely at how it was calculated."
    }), "\n", _jsx(HeroStat, {
      label: "Largest increase in New York",
      value: "+104.7%",
      subtext: "Dryden's municipal tax rate more than doubled between 2013 and 2025."
    }), "\n", _jsx(KeyFindings, {
      data: "[\r\n\"Dryden recorded the largest increase in New York, with its municipal tax rate rising 104.7%.\",\r\n\"Ellenburg and Salem also saw increases above 80%.\",\r\n\"Portage had one of the smallest increases statewide at just 3.8%.\",\r\n\"Dunkirk ranked much higher by dollar increase than by percentage increase.\",\r\n\"Looking only at percentages can produce misleading conclusions.\"\r\n]"
    }), "\n", _jsx("a", {
      id: "what-we-looked-at"
    }), "\n", _jsx(_components.h2, {
      id: "what-we-looked-at",
      children: "What we looked at"
    }), "\n", _jsx(_components.p, {
      children: "We used data published by the New York State Department of Taxation and Finance, which tracks property tax rates for towns, counties, and school districts across the state. For this analysis, we focused on one specific piece: the municipal tax rate, the part of your property tax bill that goes to your town or city government, for areas outside an incorporated village."
    }), "\n", _jsx(_components.p, {
      children: "We compared 2013 to 2025 for a specific reason. Before 2013, the state calculated these rates using assessed value. From 2013 onward, it switched to full value. Comparing a number from before that switch to a number from after it would not be a fair comparison, it would be comparing two different kinds of measurements. 2013 and 2025 both use the full value method, so the comparison holds up."
    }), "\n", _jsx(_components.p, {
      children: "We left New York City out of this analysis. The city's property tax system works differently from the rest of the state, and including it would not be a fair comparison either."
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Data Source:"
      }), " This analysis utilizes the ", _jsx(_components.a, {
        href: "https://catalog.data.gov/dataset/real-property-tax-rates-levy-data-by-municipality-beginning-2004",
        children: "Real Property Tax Rates Levy Data By Municipality"
      }), " dataset published by data.ny.gov and maintained by the State of New York."]
    }), "\n", _jsxs(Callout, {
      type: "info",
      title: "What this analysis does not measure",
      children: [_jsx("p", {
        children: "This analysis looks only at the municipal tax rate, the town or city government's share of your property tax bill. It does not measure:"
      }), _jsxs("ul", {
        children: [_jsx("li", {
          children: "school tax rates, which are often the largest part of a property tax bill"
        }), _jsx("li", {
          children: "county tax rates"
        }), _jsx("li", {
          children: "special district charges"
        }), _jsx("li", {
          children: "your actual, individual tax bill"
        }), _jsx("li", {
          children: "changes in your home's assessed value or market price"
        })]
      }), _jsx("p", {
        children: "Your total property tax bill can go up or down for reasons this analysis does not capture. A rising municipal rate does not necessarily mean your total bill rose by the same amount, and a flat municipal rate does not mean your total bill stayed the same."
      })]
    }), "\n", _jsxs(Callout, {
      type: "warning",
      title: "Data Note: State Aggregations vs. Local General Funds",
      children: [_jsxs("p", {
        children: ["The municipal rates tracked in state-level datasets reflect properties located ", _jsx("strong", {
          children: "outside of incorporated villages"
        }), ". To maintain a standardized cross-state baseline, the State of New York automatically rolls two distinct items into its high-level \"Municipal Full Value\" column:"]
      }), _jsxs("ul", {
        children: [_jsxs("li", {
          children: [_jsx("strong", {
            children: "The Part-Town Factor:"
          }), " Extra highway or zoning levies applied only to out-of-village properties to cover services village residents pay for independently."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Special Taxing Districts:"
          }), " Localized consolidated charges for fire protection, libraries, and ambulance services."]
        })]
      }), _jsx("p", {
        children: "Because of this aggregation, the state's recorded municipal rate will frequently look higher than the baseline \"General Fund\" rate listed on a town's local budget sheet."
      })]
    }), "\n", _jsx("a", {
      id: "why-percentages-mislead"
    }), "\n", _jsx(_components.h2, {
      id: "why-raw-percentages-can-mislead",
      children: "Why raw percentages can mislead"
    }), "\n", _jsx(_components.p, {
      children: "Here's a problem we ran into early on. A town that starts with a very low tax rate can show a huge percentage increase, even if the real dollar change was small. A rate moving from $0.10 to $0.40 looks like a 300% jump, but in dollar terms, it's barely noticeable."
    }), "\n", _jsx(_components.p, {
      children: "To avoid that, we set two rules before ranking any town. First, we only included towns whose 2013 tax rate was already above the 25th percentile for the state, meaning at least $3.05 per $1,000. Second, we required a real, meaningful dollar increase of at least $0.50 per $1,000 between 2013 and 2025. Towns that didn't meet both conditions were left out of the rankings below."
    }), "\n", _jsx(_components.p, {
      children: "We also checked the top results by hand. The five largest percentage increases all came with dollar increases of $2.59 or more per $1,000, real, substantial moves, not just a side effect of a small starting number."
    }), "\n", _jsx("a", {
      id: "fastest"
    }), "\n", _jsx(_components.h2, {
      id: "where-tax-rates-rose-fastest",
      children: "Where tax rates rose fastest"
    }), "\n", _jsx(DataTable, {
      highlightFirstRow: true,
      caption: "Municipal tax rate, per $1,000 of full value. Source: New York State Department of Taxation and Finance.",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Municipality\" },\r\n{ \"label\": \"County\" },\r\n{ \"label\": \"2013 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"2025 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"% Increase\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Dryden\", \"Tompkins\", \"3.17\", \"6.49\", \"104.7%\"],\r\n[\"Ellenburg\", \"Clinton\", \"4.62\", \"8.83\", \"91.1%\"],\r\n[\"Salem\", \"Washington\", \"3.19\", \"5.78\", \"81.2%\"],\r\n[\"Wayland\", \"Steuben\", \"3.55\", \"6.34\", \"78.6%\"],\r\n[\"Byron\", \"Genesee\", \"5.13\", \"9.08\", \"77.0%\"],\r\n[\"Bethany\", \"Genesee\", \"4.55\", \"7.51\", \"65.1%\"],\r\n[\"Roseboom\", \"Otsego\", \"3.89\", \"5.96\", \"53.2%\"],\r\n[\"Thurman\", \"Warren\", \"3.74\", \"5.57\", \"48.9%\"],\r\n[\"Newcomb\", \"Essex\", \"8.34\", \"11.93\", \"43.0%\"],\r\n[\"Hornellsville\", \"Steuben\", \"3.35\", \"4.63\", \"38.2%\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Dryden's increase stands well above the rest. Ellenburg and Salem follow, both more than doubling their distance from where they started in 2013, even though neither quite matches Dryden's pace."
    }), "\n", _jsxs(ExampleBlock, {
      label: "What that means for a homeowner",
      children: [_jsx(_components.p, {
        children: "For a home worth $300,000:"
      }), _jsxs(_components.ul, {
        children: ["\n", _jsxs(_components.li, {
          children: ["Dryden's municipal tax rate would have risen from roughly ", _jsx(_components.strong, {
            children: "$951 per year"
          }), " in 2013 to ", _jsx(_components.strong, {
            children: "$1,947 per year"
          }), " in 2025."]
        }), "\n", _jsxs(_components.li, {
          children: ["That's an increase of approximately ", _jsx(_components.strong, {
            children: "$996 annually"
          }), " from the municipal portion alone."]
        }), "\n"]
      }), _jsx(_components.p, {
        children: "This does not include county taxes, school taxes, or changes in assessed value."
      })]
    }), "\n", _jsx("a", {
      id: "slowest"
    }), "\n", _jsx(_components.h2, {
      id: "where-tax-rates-barely-moved",
      children: "Where tax rates barely moved"
    }), "\n", _jsx(DataTable, {
      caption: "Municipal tax rate, per $1,000 of full value. Source: New York State Department of Taxation and Finance.",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Municipality\" },\r\n{ \"label\": \"County\" },\r\n{ \"label\": \"2013 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"2025 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"% Increase\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Portage\", \"Livingston\", \"13.45\", \"13.96\", \"3.8%\"],\r\n[\"Covington\", \"Wyoming\", \"7.16\", \"7.67\", \"7.1%\"],\r\n[\"Grove\", \"Allegany\", \"12.27\", \"13.27\", \"8.1%\"],\r\n[\"Elmira\", \"Chemung\", \"16.99\", \"18.49\", \"8.8%\"],\r\n[\"Annsville\", \"Oneida\", \"7.06\", \"7.69\", \"8.9%\"],\r\n[\"LaFayette\", \"Onondaga\", \"6.48\", \"7.08\", \"9.3%\"],\r\n[\"Hope\", \"Hamilton\", \"5.66\", \"6.27\", \"10.8%\"],\r\n[\"Hornell\", \"Steuben\", \"11.45\", \"12.85\", \"12.2%\"],\r\n[\"Tully\", \"Onondaga\", \"6.10\", \"6.96\", \"14.1%\"],\r\n[\"Cameron\", \"Steuben\", \"6.50\", \"7.42\", \"14.2%\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "A small percentage increase does not always mean a town kept taxes low. Look at Portage and Elmira: both already had high tax rates back in 2013, well above most of the state. Their rates kept rising, just slowly compared to where they started. A town with a high starting rate needs a much bigger dollar increase to show the same percentage growth as a town that started low. So this list is better read as towns where the rate grew slowly relative to where it already was, not towns that kept taxes low."
    }), "\n", _jsx("a", {
      id: "dollar-increases"
    }), "\n", _jsx(_components.h2, {
      id: "the-reality-check-dollar-increases",
      children: "The reality check: dollar increases"
    }), "\n", _jsx(_components.p, {
      children: "Percentages tell part of the story. Dollar amounts tell another. Here are the ten towns with the largest actual increase in their municipal tax rate, measured in dollars per $1,000, rather than as a percentage."
    }), "\n", _jsx(DataTable, {
      caption: "Municipal tax rate, per $1,000 of full value. Source: New York State Department of Taxation and Finance.",
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Municipality\" },\r\n{ \"label\": \"County\" },\r\n{ \"label\": \"2013 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"2025 Rate\", \"align\": \"right\" },\r\n{ \"label\": \"Dollar Increase\", \"align\": \"right\" },\r\n{ \"label\": \"% Increase\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Ellenburg\", \"Clinton\", \"4.62\", \"8.83\", \"+4.21\", \"91.1%\"],\r\n[\"Byron\", \"Genesee\", \"5.13\", \"9.08\", \"+3.95\", \"77.0%\"],\r\n[\"Newcomb\", \"Essex\", \"8.34\", \"11.93\", \"+3.59\", \"43.0%\"],\r\n[\"Dryden\", \"Tompkins\", \"3.17\", \"6.49\", \"+3.32\", \"104.7%\"],\r\n[\"Bethany\", \"Genesee\", \"4.55\", \"7.51\", \"+2.96\", \"65.1%\"],\r\n[\"Wayland\", \"Steuben\", \"3.55\", \"6.34\", \"+2.79\", \"78.6%\"],\r\n[\"Dunkirk\", \"Chautauqua\", \"14.19\", \"16.91\", \"+2.72\", \"19.2%\"],\r\n[\"Salem\", \"Washington\", \"3.19\", \"5.78\", \"+2.59\", \"81.2%\"],\r\n[\"Roseboom\", \"Otsego\", \"3.89\", \"5.96\", \"+2.07\", \"53.2%\"],\r\n[\"Burns\", \"Allegany\", \"7.76\", \"9.72\", \"+1.96\", \"25.3%\"]\r\n]\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Most of the same names show up on both lists, which is a good sign. But look at Dunkirk. It does not appear anywhere near the top of the percentage rankings, its 19.2% increase looks modest next to Dryden's 104.7%. Yet in real dollar terms, Dunkirk's tax rate rose by more than most of the state. That's because Dunkirk already had a high starting rate, so the same dollar increase produces a smaller percentage. This is exactly why we built this third table. A percentage ranking alone would have missed Dunkirk's increase entirely."
    }), "\n", _jsx(ExampleBlock, {
      label: "Why this matters",
      children: _jsx(_components.p, {
        children: "If you only looked at percentage increases, you would conclude Dunkirk's property tax barely changed. If you only looked at dollar increases, you might think Dryden's increase was nothing special. Looking at both gives a fuller, more honest picture."
      })
    }), "\n", _jsx("a", {
      id: "town-size"
    }), "\n", _jsx(_components.h2, {
      id: "does-the-size-of-the-town-matter",
      children: "Does the size of the town matter?"
    }), "\n", _jsx(_components.p, {
      children: "We checked the population of every town on both lists. Most of them are small. Newcomb has about 400 residents. Roseboom has about 700. On the other side, Portage has about 750 and Grove about 500. Both the fastest-rising and slowest-rising lists are made up mostly of small towns, which mostly just reflects that most of New York's 959 municipalities are small to begin with. There is no clear pattern showing that small towns rise faster, or slower, than larger ones."
    }), "\n", _jsx(_components.p, {
      children: "Dryden is the one real exception. At roughly 13,700 people, it is far larger than every other town on either list, and it still posted the single largest increase, in both percentage and, as the table above shows, near the top in dollar terms too. That combination, a real increase in a town large enough for it to affect a meaningful number of households, is part of why Dryden is the clearest example in this whole analysis."
    }), "\n", _jsx("a", {
      id: "what-this-means"
    }), "\n", _jsx(_components.h2, {
      id: "what-this-means-for-you",
      children: "What this means for you"
    }), "\n", _jsx(_components.p, {
      children: "The goal of this analysis was not to find the highest-tax towns in New York. It was to find the towns where the municipal tax rate changed the most over time. A town can rank high on this list without having high taxes overall, and a town with very high taxes can rank low here if its rate simply held steady."
    }), "\n", _jsx(_components.p, {
      children: "If you're comparing towns, whether you're moving, buying a home, or just curious about your own town, a single percentage number rarely tells the whole story. Where a town started matters as much as how much it changed."
    }), "\n", _jsx(SoftCTA, {
      heading: "Want to check your own town?",
      body: "Our Property Tax Estimator covers thousands of counties nationwide, sourced from official data.",
      buttonText: "Try the estimator",
      buttonHref: "/property-tax"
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
