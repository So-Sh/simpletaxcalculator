import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    h3: "h3",
    li: "li",
    ol: "ol",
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
      data: "[\r\n{ \"label\": \"What you are actually paying\", \"href\": \"#what-you-pay\" },\r\n{ \"label\": \"Why the state gas tax rate can mislead you\", \"href\": \"#misleading-rate\" },\r\n{ \"label\": \"Three common ways states set or adjust their gas tax\", \"href\": \"#three-ways\" },\r\n{ \"label\": \"Many states mix methods\", \"href\": \"#mixed-methods\" },\r\n{ \"label\": \"Rate vs. revenue\", \"href\": \"#rate-vs-revenue\" },\r\n{ \"label\": \"How to find your next change date\", \"href\": \"#find-your-date\" },\r\n{ \"label\": \"Quick answers\", \"href\": \"#quick-answers\" }\r\n]"
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Educational note",
      children: _jsx("p", {
        children: "This article provides general educational information only and is not tax, legal, or financial advice. Gas tax rates change often. Confirm current rates with your state revenue agency before making decisions that depend on an exact figure."
      })
    }), "\n", _jsx(_components.p, {
      children: "Some states set a gasoline tax once and leave it alone for decades. Others adjust it automatically for inflation, fuel prices, or another formula. This guide explains how those systems work, why your state's rate can change without a new tax bill, and how to find out when your next adjustment is due."
    }), "\n", _jsxs(Callout, {
      type: "info",
      title: "Temporary suspensions in 2026 (as of October 14, 2026)",
      children: [_jsx("p", {
        children: "Rising fuel prices have led several states to suspend or freeze their gas taxes. The rates in this article are the regular rates from July 1, 2026, and do not reflect these temporary changes:"
      }), _jsxs("ul", {
        children: [_jsxs("li", {
          children: [_jsx("strong", {
            children: "Georgia:"
          }), " motor fuel excise tax suspended September 29 through October 29, 2026."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Indiana:"
          }), " gasoline excise tax and gasoline use tax suspended through November 4, 2026."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "North Carolina:"
          }), " the 41¢ motor fuel tax suspended through November 30, 2026."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Ohio:"
          }), " a 90-day holiday that began October 4, 2026, with the rate set at $0.0001 per gallon."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Illinois:"
          }), " the July 1, 2026 increase was suspended through December 31, 2026."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Kentucky:"
          }), " the July 1, 2026 increase was frozen after a temporary 10¢ cut ended in June."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Utah:"
          }), " a temporary 6¢ cut, to 31.9¢ per gallon, from July 1 through December 31, 2026."]
        }), _jsxs("li", {
          children: [_jsx("strong", {
            children: "Federal diesel:"
          }), " the federal rates are unchanged. An executive order signed October 5, 2026 directs Treasury to defer the federal tax on dyed diesel used in highway vehicles through December 31, 2026, and implementing guidance was still pending in early October."]
        })]
      }), _jsx("p", {
        children: "Several of these end within weeks and some may be extended, so check your state revenue agency for current dates."
      })]
    }), "\n", _jsx(KeyFindings, {
      data: "[\r\n\"The headline gas tax rate is usually just the excise tax. Total state-level taxes can be several times higher.\",\r\n\"Flat-rate states like Texas have not changed their rate in over 30 years, so inflation has cut its real value.\",\r\n\"Indexed states adjust automatically on a schedule, so their rate can change without a new law.\",\r\n\"Many states mix methods, so no single label fits every state.\",\r\n\"Several states have temporarily suspended or frozen their gas tax in 2026. See the box above.\"\r\n]"
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "About the data",
      children: _jsxs("p", {
        children: ["Rates in this article come from the U.S. Energy Information Administration's July 1, 2026 update (corrected in March 2026), unless noted. Temporary changes after July are not in the tables and are listed in the box above. For the current rate in your state, use our ", _jsx("a", {
          href: "/gas-tax",
          children: "gas tax calculator"
        }), "."]
      })
    }), "\n", _jsx("a", {
      id: "what-you-pay"
    }), "\n", _jsx(_components.h2, {
      id: "what-you-are-actually-paying",
      children: "What you are actually paying"
    }), "\n", _jsx(_components.p, {
      children: "Every gallon of gas carries several layers of tax:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Federal excise tax:"
        }), " 18.4¢ per gallon for gasoline and 24.4¢ for diesel. It is the same in every state and has not changed since October 1, 1993."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "State excise tax:"
        }), " a cents-per-gallon charge set by each state. Most of this guide is about how this number is set and changed."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Other state charges:"
        }), " environmental fees, inspection fees, and in some states a sales tax or wholesale tax on fuel."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Local taxes:"
        }), " some counties and cities add their own."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "You never pay gas tax at checkout. Distributors pay it before the fuel reaches the station, and the station builds it into the price on the sign."
    }), "\n", _jsx(ExampleBlock, {
      label: "Example",
      children: _jsx(_components.p, {
        children: "Take a 15-gallon fill-up in Texas. State tax is 20¢ × 15 = $3.00. Federal tax is 18.4¢ × 15 = $2.76. That is $5.76 in taxes already inside the pump price."
      })
    }), "\n", _jsx("a", {
      id: "misleading-rate"
    }), "\n", _jsx(_components.h2, {
      id: "why-the-state-gas-tax-rate-can-mislead-you",
      children: "Why the state gas tax rate can mislead you"
    }), "\n", _jsx(_components.p, {
      children: "If your state's rate is listed as 40¢, you might assume you pay 40¢ per gallon in state taxes. That isn't always true, because the headline number is usually just the excise tax."
    }), "\n", _jsx(_components.p, {
      children: "Here is how far the excise rate and the total state-level rate can differ:"
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"Excise (¢/gal)\", \"align\": \"right\" },\r\n{ \"label\": \"Total (¢/gal)\", \"align\": \"right\" },\r\n{ \"label\": \"What is added\" }\r\n],\r\n\"rows\": [\r\n[\"New Jersey\", \"10.5\", \"49.1\", \"Petroleum products gross receipts tax\"],\r\n[\"New York\", \"8.05\", \"24.18\", \"Petroleum business tax and fees\"],\r\n[\"Connecticut\", \"25.0\", \"25.0\", \"Gross earnings tax excluded from comparable total\"],\r\n[\"Indiana\", \"37.0\", \"63.1\", \"Gasoline use tax and other fees\"],\r\n[\"California\", \"63.4\", \"73.64\", \"Sales tax and other included taxes and fees\"]\r\n],\r\n\"caption\": \"July 2026. Excise rates are shown separately from total state gasoline taxes and fees. Totals use Tax Foundation data and exclude federal taxes, certain gross-receipts taxes, and local taxes.\"\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "New Jersey's excise rate looks like one of the lowest in the country. Once the other layers are counted, it is much closer to the middle of the pack. Even the totals can understate the cost. Hawaii's counties add their own fuel taxes, and California's cap-and-trade costs are not counted in the figures above."
    }), "\n", _jsx(_components.p, {
      children: "When you compare states, look at the total, not just the excise rate."
    }), "\n", _jsx("a", {
      id: "three-ways"
    }), "\n", _jsx(_components.h2, {
      id: "three-common-ways-states-set-or-adjust-their-gas-tax",
      children: "Three common ways states set or adjust their gas tax"
    }), "\n", _jsx(_components.p, {
      children: "States use many different designs, and these three are the most common. Many states combine them, so don't expect every state to fit neatly into one bucket."
    }), "\n", _jsx(_components.h3, {
      id: "1-flat-rates-changed-only-by-lawmakers",
      children: "1. Flat rates, changed only by lawmakers"
    }), "\n", _jsx(_components.p, {
      children: "A flat-rate state sets a cents-per-gallon number in law. It stays there until the legislature votes to change it."
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Texas:"
        }), " 20¢ per gallon, unchanged since October 1, 1991."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Alaska:"
        }), " an 8¢ base rate unchanged since 1970, or 8.95¢ with fees."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Delaware:"
        }), " 23¢, unchanged since 1995."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Arizona:"
        }), " 18¢ for gasoline, unchanged since 1991."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The benefit is predictability. The drawback is that the tax loses value over time, which we cover below."
    }), "\n", _jsx(_components.h3, {
      id: "2-indexed-rates-adjusted-by-a-formula",
      children: "2. Indexed rates, adjusted by a formula"
    }), "\n", _jsx(_components.p, {
      children: "An indexed state ties its rate to a measure such as inflation, so the rate changes on a schedule without a new vote."
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Florida:"
        }), " adjusts every year based on the Consumer Price Index (CPI)."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Virginia:"
        }), " the base rate is indexed annually to CPI-U."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Michigan:"
        }), " since January 1, 2026, it uses one inflation-indexed excise tax of 52.4¢."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Washington:"
        }), " gasoline rises 2% a year for inflation, starting July 1, 2026."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "North Carolina:"
        }), " adjusts based on population change and a CPI energy index."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Minnesota:"
        }), " adjusts annually based on a highway construction cost index."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "California:"
        }), " adjusts annually for inflation, each July 1."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Illinois:"
        }), " adjusts annually for inflation, each July 1. The July 2026 increase was suspended through December 31, 2026."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Georgia:"
        }), " adjusts each January 1 for inflation and fuel efficiency."]
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["This is why a state can show up on a \"gas tax changed this year\" list even though no new law passed. Our ", _jsx(_components.a, {
        href: "/blog/gas-tax-changes-by-state-2026",
        children: "2026 gas tax changes report"
      }), " shows how many states moved in a single year."]
    }), "\n", _jsx(_components.h3, {
      id: "3-market-linked-rates-tied-to-fuel-prices-or-wholesale-values",
      children: "3. Market-linked rates, tied to fuel prices or wholesale values"
    }), "\n", _jsx(_components.p, {
      children: "In some states, the gas tax is linked partly to the price of fuel or another market measure. When that measure changes, the rate can change too. These changes usually come on a set schedule, not every time the pump price moves."
    }), "\n", _jsx(_components.p, {
      children: "Utah is a good example. Its rate is adjusted annually using a rolling three-year average of wholesale fuel prices. A short price spike won't move the rate much, but a sustained rise or fall over several years will."
    }), "\n", _jsx(_components.p, {
      children: "Other examples:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Nebraska:"
        }), " a fixed tax plus wholesale-linked components, adjusted twice a year."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Indiana:"
        }), " a gasoline use tax with a variable 7% share, reset monthly."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "West Virginia:"
        }), " a flat component plus a 5% wholesale price component, adjusted annually."]
      }), "\n"]
    }), "\n", _jsx("a", {
      id: "mixed-methods"
    }), "\n", _jsx(_components.h2, {
      id: "many-states-mix-methods",
      children: "Many states mix methods"
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"State\" },\r\n{ \"label\": \"State taxes & fees (¢/gal)\", \"align\": \"right\" },\r\n{ \"label\": \"Main mechanism\" },\r\n{ \"label\": \"Notes\" }\r\n],\r\n\"rows\": [\r\n[\"Texas\", \"20.0\", \"Flat\", \"Unchanged since October 1991\"],\r\n[\"Alaska\", \"8.95\", \"Flat\", \"Lowest state gasoline tax; includes applicable fee\"],\r\n[\"Florida\", \"40.10\", \"Indexed (CPI, annual)\", \"Local-option taxes and other levies contribute to the total\"],\r\n[\"Virginia\", \"42.40\", \"Indexed (CPI-U, annual)\", \"Includes the storage tank fee and other state tax components\"],\r\n[\"Michigan\", \"53.40\", \"Indexed (inflation)\", \"52.4¢ motor fuel tax plus other included components\"],\r\n[\"Washington\", \"60.17\", \"Indexed (2% annually)\", \"Motor fuel tax increased to 56.5¢ on July 1, 2026\"],\r\n[\"California\", \"73.64\", \"Indexed (annual)\", \"63.4¢ excise tax plus sales tax and other included components\"],\r\n[\"Illinois\", \"70.40\", \"Indexed (annual)\", \"July 2026 CPI increase suspended through December 31, 2026\"],\r\n[\"Georgia\", \"34.05\", \"Indexed (CPI and fuel efficiency)\", \"State motor fuel tax collection suspended through November 5, 2026\"],\r\n[\"Utah\", \"32.55\", \"Market-linked\", \"Temporary 6¢ reduction effective July 1 through December 31, 2026\"],\r\n[\"Nebraska\", \"32.70\", \"Formula, twice a year\", \"31.8¢ motor fuel tax plus 0.9¢ petroleum release fee\"],\r\n[\"Maryland\", \"46.81\", \"Combined\", \"Includes the base tax, CPI adjustment, and sales-tax equivalent\"],\r\n[\"Connecticut\", \"25.00\", \"Flat plus market-linked\", \"Separate 8.1% petroleum products gross earnings tax is excluded\"],\r\n[\"West Virginia\", \"35.70\", \"Flat plus market-linked\", \"20.5¢ flat component plus a variable wholesale-price component\"]\r\n],\r\n\"caption\": \"State gasoline taxes and included fees, July 2026, in cents per gallon. Based on Tax Foundation state tax comparisons and official state rate schedules. Certain local taxes, gross-receipts taxes, and environmental-program costs are excluded.\"\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "Maryland shows why one label isn't enough. It combines a base tax, inflation adjustments, and a sales-tax-style component into a single rate."
    }), "\n", _jsx("a", {
      id: "rate-vs-revenue"
    }), "\n", _jsx(_components.h2, {
      id: "rate-vs-revenue-why-a-tax-increase-isnt-always-a-tax-increase",
      children: "Rate vs. revenue: why a tax increase isn't always a tax increase"
    }), "\n", _jsx(_components.p, {
      children: "Indexed taxes are often designed to keep road funding steady, not to make gas more expensive."
    }), "\n", _jsx(HeroStat, {
      label: "Texas gas tax rate",
      value: "20¢",
      subtext: "Unchanged since October 1, 1991"
    }), "\n", _jsx(_components.p, {
      children: "Consider the difference between nominal and real value. Texas's 20¢ rate has not changed since 1991, but consumer prices have more than doubled since then. The same 20¢ now buys far less road work than it did. Construction costs rise, cars get more fuel-efficient, and the tax collects less per mile driven."
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Nominal vs. real tax rate",
      children: _jsx("p", {
        children: "A tax of 20¢ per gallon today doesn't buy the same amount of road funding that 20¢ did decades ago."
      })
    }), "\n", _jsx(_components.p, {
      children: "That is one reason states move away from flat rates and toward indexing. If a state's rate is indexed to inflation, a small yearly increase may only maintain the tax's purchasing power. Washington's 2% annual adjustment is about 1.1¢ on a 55.4¢ rate. It is meant to keep pace with rising costs, not to add a new burden."
    }), "\n", _jsx(_components.p, {
      children: "Headline changes can also mislead the other way. Michigan's excise rate jumped to 52.4¢ in 2026, but the state eliminated its 6% sales tax on fuel at the same time. The excise number alone overstates how much more drivers pay."
    }), "\n", _jsx(_components.p, {
      children: "Why do states differ so much? Some lean more heavily on fuel taxes for roads than others. Political choices matter too. So does the shift toward more fuel-efficient and electric vehicles, which means each gallon-based tax dollar covers fewer miles of driving."
    }), "\n", _jsx("a", {
      id: "find-your-date"
    }), "\n", _jsx(_components.h2, {
      id: "how-to-find-your-next-change-date",
      children: "How to find your next change date"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: ["Start with our ", _jsx(_components.a, {
          href: "/gas-tax",
          children: "gas tax calculator"
        }), " for a national view, then open your state's page."]
      }), "\n", _jsx(_components.li, {
        children: "Check whether your state is flat, indexed, or market-linked, using the table above and your state's page."
      }), "\n", _jsxs(_components.li, {
        children: ["For indexed and formula states, look for the adjustment date. Many adjust on January 1 or July 1. Iowa's most recent change, for example, took effect July 1, 2026. See the ", _jsx(_components.a, {
          href: "/iowa/gas-tax",
          children: "Iowa gas tax page"
        }), " for details."]
      }), "\n", _jsx(_components.li, {
        children: "Check whether a temporary suspension applies to your state right now."
      }), "\n", _jsx(_components.li, {
        children: "Check your state revenue department's site before making any decision that depends on an exact figure."
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["Popular state pages: ", _jsx(_components.a, {
        href: "/california/gas-tax",
        children: "California"
      }), ", ", _jsx(_components.a, {
        href: "/illinois/gas-tax",
        children: "Illinois"
      }), ", ", _jsx(_components.a, {
        href: "/indiana/gas-tax",
        children: "Indiana"
      }), ", ", _jsx(_components.a, {
        href: "/ohio/gas-tax",
        children: "Ohio"
      }), ", ", _jsx(_components.a, {
        href: "/tennessee/gas-tax",
        children: "Tennessee"
      }), ", ", _jsx(_components.a, {
        href: "/delaware/gas-tax",
        children: "Delaware"
      }), ", ", _jsx(_components.a, {
        href: "/kentucky/gas-tax",
        children: "Kentucky"
      }), ", ", _jsx(_components.a, {
        href: "/maine/gas-tax",
        children: "Maine"
      }), "."]
    }), "\n", _jsx("a", {
      id: "quick-answers"
    }), "\n", _jsx(FaqAccordion, {
      title: "Quick answers",
      data: "[\r\n{\r\n\"question\": \"Why does my state gas tax change every year?\",\r\n\"answer\": \"Many states index their rate to inflation or another formula, so it adjusts on a schedule even without a new law.\"\r\n},\r\n{\r\n\"question\": \"What is an indexed gas tax?\",\r\n\"answer\": \"It is a tax whose rate rises or falls automatically based on a measure such as inflation (CPI), a construction cost index, or wholesale fuel prices.\"\r\n},\r\n{\r\n\"question\": \"What is the difference between a flat and a variable gas tax?\",\r\n\"answer\": \"A flat tax stays at a fixed cents-per-gallon amount until lawmakers change it. A variable tax is linked to a market measure and can change on a set schedule when that measure moves.\"\r\n},\r\n{\r\n\"question\": \"Does the federal gas tax change by state?\",\r\n\"answer\": \"No. The federal tax is 18.4 cents per gallon for gasoline and 24.4 cents for diesel in every state, and the rates have not changed since 1993. A temporary federal deferral applies to dyed diesel used on highways through December 31, 2026, but the rate itself is unchanged.\"\r\n},\r\n{\r\n\"question\": \"Is gas tax included in the price at the pump?\",\r\n\"answer\": \"Yes. Distributors pay the tax before the fuel reaches the station, so the posted price already includes it.\"\r\n},\r\n{\r\n\"question\": \"Are any states suspending their gas tax right now?\",\r\n\"answer\": \"Yes. As of October 14, 2026, Georgia, Indiana, North Carolina, and Ohio have temporary suspensions, and Illinois has suspended its July increase. Dates change, so check your state revenue agency.\"\r\n},\r\n{\r\n\"question\": \"Which state has the highest gas tax?\",\r\n\"answer\": \"California, at 63.4 cents per gallon in total state taxes and fees as of July 1, 2026, according to the EIA. Our gas tax calculator page has the full rankings.\"\r\n},\r\n{\r\n\"question\": \"Which state has the lowest gas tax?\",\r\n\"answer\": \"Alaska, at about 9 cents per gallon. Our gas tax calculator page has the full rankings.\"\r\n}\r\n]"
    }), "\n", _jsx(_components.h2, {
      id: "the-bottom-line",
      children: "The bottom line"
    }), "\n", _jsx(_components.p, {
      children: "A state's gas tax is set by one of a few common designs, and many states use more than one. Flat rates stay put until lawmakers act. Indexed and market-linked rates move on a schedule. The excise rate is only part of what you pay, so compare totals, not headlines. And in 2026, some states have paused the tax altogether for a few weeks, so check before you assume."
    }), "\n", _jsx(SoftCTA, {
      heading: "See the gas tax in your state",
      body: "Check your state's excise and total rate, plus what a fill-up costs in taxes.",
      buttonText: "Open the Gas Tax Calculator",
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
