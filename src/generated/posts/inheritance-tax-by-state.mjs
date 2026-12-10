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
      data: "[\r\n{ \"label\": \"What you would pay on $100,000\", \"href\": \"#hundred-thousand\" },\r\n{ \"label\": \"Pennsylvania\", \"href\": \"#pennsylvania\" },\r\n{ \"label\": \"New Jersey inheritance tax rates\", \"href\": \"#new-jersey\" },\r\n{ \"label\": \"Inheritance tax in Nebraska\", \"href\": \"#nebraska\" },\r\n{ \"label\": \"Kentucky\", \"href\": \"#kentucky\" },\r\n{ \"label\": \"Maryland\", \"href\": \"#maryland\" },\r\n{ \"label\": \"Which state rules apply to you\", \"href\": \"#which-state\" },\r\n{ \"label\": \"Quick answers\", \"href\": \"#quick-answers\" }\r\n]"
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Educational note",
      children: _jsx("p", {
        children: "This article provides general educational information only and is not tax, legal, or financial advice. Inheritance tax rules depend on your relationship to the person who died, the type of property, and where it is located. Confirm current rules with the state revenue agency or a qualified adviser before making decisions."
      })
    }), "\n", _jsx(_components.p, {
      children: "Say you inherit $100,000. If you are a friend of the person who died, you could owe $15,000 in Pennsylvania or New Jersey, around $10,000 to $12,700 in Maryland, Kentucky, or Nebraska, and nothing in the 45 states with no inheritance tax. Your relationship to the person who died decides most of it."
    }), "\n", _jsxs(_components.p, {
      children: ["This guide shows what each of the five inheritance-tax states would charge, how each system works, and which state's rules apply to you. Rates and exemptions reflect state rules in effect as of August 2026, with Kentucky checked against the law as amended in April 2026. We skip the basic definitions here. For how inheritance tax differs from estate tax, read our ", _jsx(_components.a, {
        href: "/blog/inheritance-tax-vs-estate-tax",
        children: "inheritance tax vs estate tax guide"
      }), "."]
    }), "\n", _jsx(HeroStat, {
      label: "States with an inheritance tax",
      value: "5",
      subtext: "Down from six after Iowa repealed its tax for deaths on or after January 1, 2025"
    }), "\n", _jsx(KeyFindings, {
      data: "[\r\n\"Only five states charge an inheritance tax: Pennsylvania, New Jersey, Nebraska, Kentucky, and Maryland.\",\r\n\"Surviving spouses owe nothing in all five states.\",\r\n\"Your relationship to the person who died matters more than the size of the estate.\",\r\n\"Which state applies generally depends on where the person who died lived and where certain property is located, not where the heir lives.\",\r\n\"Maryland is the only state with both an inheritance tax and an estate tax.\"\r\n]"
    }), "\n", _jsx("a", {
      id: "hundred-thousand"
    }), "\n", _jsx(_components.h2, {
      id: "what-you-would-pay-on-a-100000-inheritance",
      children: "What you would pay on a $100,000 inheritance"
    }), "\n", _jsx(_components.p, {
      children: "Here is the tax on a $100,000 inheritance, by relationship and state:"
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Heir\" },\r\n{ \"label\": \"Pennsylvania\", \"align\": \"right\" },\r\n{ \"label\": \"New Jersey\", \"align\": \"right\" },\r\n{ \"label\": \"Nebraska\", \"align\": \"right\" },\r\n{ \"label\": \"Kentucky\", \"align\": \"right\" },\r\n{ \"label\": \"Maryland\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Adult child\", \"$4,500\", \"$0\", \"$0\", \"$0\", \"$0\"],\r\n[\"Sibling\", \"$12,000\", \"$8,250\", \"$0\", \"$0\", \"$0\"],\r\n[\"Niece or nephew\", \"$15,000\", \"$15,000\", \"$6,600\", \"$0\", \"$10,000\"],\r\n[\"Friend\", \"$15,000\", \"$15,000\", \"$11,250\", \"$12,670\", \"$10,000\"]\r\n],\r\n\"caption\": \"Tax on a single $100,000 inheritance, no early-payment discount. Kentucky figures apply to deaths on or after January 1, 2026.\"\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "These figures assume one $100,000 bequest to one person, with no other transfers. They also assume the adult child is over 21 (Pennsylvania exempts a child 21 or younger inheriting from a parent) and that the heir is 22 or older (Nebraska exempts younger heirs entirely). Your own result will differ if your situation does not fit."
    }), "\n", _jsx(_components.p, {
      children: "Here is how each number works:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Pennsylvania:"
        }), " a flat rate on the full amount. 4.5% for an adult child, 12% for a sibling, 15% for everyone else."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "New Jersey:"
        }), " a sibling is Class C, so the first $25,000 is exempt and the rest is taxed at 11%: ($100,000 − $25,000) × 11% = $8,250. Nieces, nephews, and friends are Class D, taxed at 15% from the first dollar."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Nebraska:"
        }), " a niece or nephew gets a $40,000 exemption, then 11%: $60,000 × 11% = $6,600. A friend gets a $25,000 exemption, then 15%: $75,000 × 15% = $11,250. Children and siblings have a $100,000 exemption, so nothing is owed at this amount."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Kentucky:"
        }), " a friend is Class C. The bracket tax is $12,700, less $30 for the $500 exemption, which comes to $12,670. Details are in the Kentucky section below."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Maryland:"
        }), " a flat 10% on collateral heirs: $100,000 × 10% = $10,000."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "A graduated rate applies only to the part of the inheritance inside each bracket. It is not the rate you pay on the whole amount."
    }), "\n", _jsx("a", {
      id: "pennsylvania"
    }), "\n", _jsx(_components.h2, {
      id: "pennsylvania-the-simplest-system",
      children: "Pennsylvania: the simplest system"
    }), "\n", _jsx(_components.p, {
      children: "Pennsylvania has no exemption threshold. The tax applies from the first dollar to any beneficiary who is not exempt. The rate depends only on who you are:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Spouse:"
        }), " 0%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Child 21 or younger, inheriting from a parent:"
        }), " 0%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Parent, inheriting from a child 21 or younger:"
        }), " 0%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Adult children, grandchildren, stepchildren, parents, and grandparents:"
        }), " 4.5%, unless one of the exemptions above applies."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Siblings, including half-siblings:"
        }), " 12%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Everyone else, including nieces, nephews, friends, and unmarried partners:"
        }), " 15%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Qualified charities and government entities:"
        }), " 0%."]
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["If the tax is paid within three months of the date of death, Pennsylvania gives a 5% discount on the tax due. The return is due within nine months. See our ", _jsx(_components.a, {
        href: "/pennsylvania/inheritance-tax",
        children: "Pennsylvania inheritance tax page"
      }), " for the full calculator."]
    }), "\n", _jsx("a", {
      id: "new-jersey"
    }), "\n", _jsx(_components.h2, {
      id: "new-jersey-inheritance-tax-rates",
      children: "New Jersey inheritance tax rates"
    }), "\n", _jsx(_components.p, {
      children: "New Jersey sorts heirs into classes and taxes transfers of $500 or more:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class A:"
        }), " spouse, civil union or domestic partner, children, stepchildren, grandchildren, parents, and grandparents. Fully exempt."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class C:"
        }), " siblings and sons- and daughters-in-law. The first $25,000 is exempt. Then 11% up to $1,100,000, 13% up to $1,400,000, 14% up to $1,700,000, and 16% above that."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class D:"
        }), " everyone else, including nieces, nephews, cousins, friends, and unmarried partners. No exemption. 15% on the first $700,000 and 16% above that."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class E:"
        }), " charities, government entities, and religious or educational institutions. Fully exempt."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "New Jersey's highest inheritance-tax rate is 16%, but that does not mean a sibling pays 16%. For Class C, 16% applies only to the part above $1,700,000."
    }), "\n", _jsxs(_components.p, {
      children: ["Friends and unmarried partners are the most exposed. A long-term partner who is not a spouse or registered partner is Class D, so a $100,000 inheritance costs $15,000. A spouse would owe nothing. The return is due within eight months, and there is no early-payment discount. Try the ", _jsx(_components.a, {
        href: "/new-jersey/inheritance-tax",
        children: "New Jersey inheritance tax calculator"
      }), " to run your own numbers."]
    }), "\n", _jsx("a", {
      id: "nebraska"
    }), "\n", _jsx(_components.h2, {
      id: "inheritance-tax-in-nebraska-big-exemptions-collected-by-counties",
      children: "Inheritance tax in Nebraska: big exemptions, collected by counties"
    }), "\n", _jsx(_components.p, {
      children: "Nebraska has the largest exemptions of the five states, and it is the only one where the county collects the tax. You pay it to the county treasurer where the person who died lived, or where the real estate is located. The rates and exemptions are still set by state law."
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Class\" },\r\n{ \"label\": \"Who\" },\r\n{ \"label\": \"Exemption\", \"align\": \"right\" },\r\n{ \"label\": \"Rate above exemption\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"Spouse\", \"Surviving spouse\", \"Fully exempt\", \"0%\"],\r\n[\"Class 1\", \"Parents, grandparents, siblings, children, other lineal descendants\", \"$100,000\", \"1%\"],\r\n[\"Class 2\", \"Aunts, uncles, nieces, nephews, and their spouses and descendants\", \"$40,000\", \"11%\"],\r\n[\"Class 3\", \"All other beneficiaries\", \"$25,000\", \"15%\"]\r\n],\r\n\"caption\": \"Anyone under age 22 is fully exempt, regardless of class (effective January 1, 2023).\"\r\n}"
    }), "\n", _jsxs(_components.p, {
      children: ["The filing deadline is 12 months, and there is no early-payment discount. Because the rate applies only above the exemption, a close relative inheriting under $100,000 owes nothing. See our ", _jsx(_components.a, {
        href: "/nebraska/inheritance-tax",
        children: "Nebraska inheritance tax page"
      }), " for the full rules."]
    }), "\n", _jsx("a", {
      id: "kentucky"
    }), "\n", _jsx(_components.h2, {
      id: "kentucky-the-one-that-just-changed",
      children: "Kentucky: the one that just changed"
    }), "\n", _jsx(_components.p, {
      children: "Kentucky has three classes, and the exemptions are small:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class A:"
        }), " fully exempt. This includes the spouse, parents, children, stepchildren, grandchildren, and siblings (including half-siblings). Since the 2026 change, it also includes nieces and nephews."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class B:"
        }), " sons- and daughters-in-law, aunts and uncles, and great-grandchildren. $1,000 exemption, then graduated rates from 4% to 16%."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Class C:"
        }), " everyone else, including cousins, friends, and most organizations. $500 exemption, then graduated rates from 6% to 16%."]
      }), "\n"]
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Kentucky changed its law in 2026",
      children: _jsx("p", {
        children: "Under amendments effective April 27, 2026, nieces and nephews (including half-nieces and half-nephews) are Class A and fully exempt. The change applies to estates of people who died on or after January 1, 2026. For earlier deaths, the previous version of the law generally applies, and nieces and nephews were Class B. Older guides may still show the old classes."
      })
    }), "\n", _jsx(_components.p, {
      children: "Here are the Kentucky brackets. Each rate applies only to the slice of the inheritance inside that bracket."
    }), "\n", _jsx(DataTable, {
      data: "{\r\n\"columns\": [\r\n{ \"label\": \"Slice of inheritance\" },\r\n{ \"label\": \"Class B rate\", \"align\": \"right\" },\r\n{ \"label\": \"Class C rate\", \"align\": \"right\" }\r\n],\r\n\"rows\": [\r\n[\"First $10,000\", \"4%\", \"6%\"],\r\n[\"$10,001 to $20,000\", \"5%\", \"8%\"],\r\n[\"$20,001 to $30,000\", \"6%\", \"10%\"],\r\n[\"$30,001 to $45,000\", \"8%\", \"12%\"],\r\n[\"$45,001 to $60,000\", \"10%\", \"14%\"],\r\n[\"$60,001 to $100,000\", \"12%\", \"16%\"],\r\n[\"$100,001 to $200,000\", \"14%\", \"16%\"],\r\n[\"Over $200,000\", \"16%\", \"16%\"]\r\n],\r\n\"caption\": \"Source: Kentucky Revised Statutes 140.070 and 140.080, as amended in 2026.\"\r\n}"
    }), "\n", _jsx(_components.p, {
      children: "The exemption comes off the lowest bracket. In practice, that cuts the tax by $40 for Class B (4% of $1,000) or $30 for Class C (6% of $500)."
    }), "\n", _jsxs(ExampleBlock, {
      label: "Example",
      children: [_jsx(_components.p, {
        children: "A friend inherits $100,000 from a Kentucky resident. That is Class C. The tax is $600 on the first $10,000, $800 on the next $10,000, $1,000 on the next $10,000, $1,800 on the next $15,000, $2,100 on the next $15,000, and $6,400 on the remaining $40,000. That adds up to $12,700. The $500 exemption removes $30, so the tax is $12,670."
      }), _jsx(_components.p, {
        children: "An aunt or uncle (Class B) inheriting the same $100,000 would owe $9,000 in bracket tax, less $40, for $8,960."
      })]
    }), "\n", _jsxs(_components.p, {
      children: ["Kentucky gives a 5% discount if the tax is paid within nine months of death. The return is due within 18 months. Kentucky has no estate tax, so the inheritance tax is the only state-level death tax. See our ", _jsx(_components.a, {
        href: "/kentucky/inheritance-tax",
        children: "Kentucky inheritance tax page"
      }), " for more."]
    }), "\n", _jsx("a", {
      id: "maryland"
    }), "\n", _jsx(_components.h2, {
      id: "maryland-inheritance-tax-plus-estate-tax",
      children: "Maryland: inheritance tax plus estate tax"
    }), "\n", _jsx(_components.p, {
      children: "Maryland is the only state that has both an inheritance tax and a separate estate tax. They work differently."
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "The inheritance tax"
      }), " is simple. Spouses, registered domestic partners, parents, grandparents, children, stepchildren, grandchildren, siblings, and sons- and daughters-in-law are exempt. Everyone else, called collateral heirs, pays a flat 10% on the value of what they receive. That covers nieces, nephews, aunts, uncles, cousins, friends, and unmarried partners. Inheritances of $1,000 or less per person are exempt."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "The estate tax"
      }), " is paid by the estate before anything is distributed. It has a $5 million exemption per individual, which is not adjusted for inflation, and a top rate of 16%. The $5 million threshold applies only to the estate tax. It is not an inheritance tax exemption."]
    }), "\n", _jsxs(_components.p, {
      children: ["The two taxes overlap, but Maryland credits inheritance tax paid against estate tax owed, so the same assets are not fully taxed twice. The return is due within nine months. See our ", _jsx(_components.a, {
        href: "/maryland/inheritance-tax",
        children: "Maryland inheritance tax page"
      }), " for details."]
    }), "\n", _jsx("a", {
      id: "which-state"
    }), "\n", _jsx(_components.h2, {
      id: "which-states-rules-apply-to-you",
      children: "Which state's rules apply to you?"
    }), "\n", _jsx(_components.p, {
      children: "Which state's inheritance tax applies generally depends on where the person who died lived and where certain property is located, not where the heir lives."
    }), "\n", _jsx(_components.p, {
      children: "For example, if your aunt lived in Pennsylvania, her estate may owe Pennsylvania inheritance tax even if you live in Texas. If she lived in a state with no inheritance tax, you generally would not owe one just because you live in a state that has it. Property can change this. Real estate in a taxing state may be taxable there even if the owner lived elsewhere. Kentucky's statute, for example, has rules for property of people who died as nonresidents and prorates the exemption for them, and Nebraska allows payment to the county where real estate is located."
    }), "\n", _jsx(_components.p, {
      children: "Federal rules are separate. There is no federal inheritance tax. The federal estate tax is paid by the estate, and it only applies above the exemption, which is $15 million per person for 2026 ($30 million for a married couple using portability). Fewer than 1% of estates owe it."
    }), "\n", _jsxs(_components.p, {
      children: ["If you inherit assets like stocks or a house and later sell them, a different tax can apply. Inherited assets generally get a stepped-up cost basis, which can shrink the capital gain. Our ", _jsx(_components.a, {
        href: "/blog/how-capital-gains-tax-is-calculated",
        children: "capital gains calculation guide"
      }), " explains how that works."]
    }), "\n", _jsx("a", {
      id: "quick-answers"
    }), "\n", _jsx(FaqAccordion, {
      title: "Quick answers",
      data: "[\r\n{\r\n\"question\": \"Which states have an inheritance tax?\",\r\n\"answer\": \"Five states: Pennsylvania, New Jersey, Nebraska, Kentucky, and Maryland. The other 45 states do not have a state inheritance tax.\"\r\n},\r\n{\r\n\"question\": \"Did Iowa repeal its inheritance tax?\",\r\n\"answer\": \"Yes. Iowa repealed its inheritance tax effective January 1, 2025, so it applies to deaths before that date only.\"\r\n},\r\n{\r\n\"question\": \"Do spouses pay inheritance tax?\",\r\n\"answer\": \"No. Surviving spouses are fully exempt in all five inheritance-tax states.\"\r\n},\r\n{\r\n\"question\": \"Do I pay inheritance tax if I live in a state without one?\",\r\n\"answer\": \"It depends on where the person who died lived and where their property is located, not where you live. If they lived in one of the five taxing states, tax may be owed even if you live elsewhere.\"\r\n},\r\n{\r\n\"question\": \"Is there a federal inheritance tax?\",\r\n\"answer\": \"No. The federal government has an estate tax, which is paid by the estate and only applies above $15 million per person for 2026.\"\r\n},\r\n{\r\n\"question\": \"What is the difference between an inheritance tax and an estate tax?\",\r\n\"answer\": \"An inheritance tax is paid by the person who receives the property, and the rate depends on their relationship to the person who died. An estate tax is paid by the estate before distribution, based on the estate size.\"\r\n},\r\n{\r\n\"question\": \"When is an inheritance tax return due?\",\r\n\"answer\": \"Based on our data, the deadline is 9 months in Pennsylvania and Maryland, 8 months in New Jersey, 12 months in Nebraska, and 18 months in Kentucky. Confirm the deadline with the state revenue agency.\"\r\n}\r\n]"
    }), "\n", _jsx(_components.h2, {
      id: "the-bottom-line",
      children: "The bottom line"
    }), "\n", _jsx(_components.p, {
      children: "Only five states charge an inheritance tax, and in every one of them a surviving spouse pays nothing. Beyond that, the bill depends on who you are to the person who died. Children and siblings are often exempt or taxed lightly, while friends and unmarried partners can face the highest rates, from 10% to 16%. Kentucky changed its rules in 2026, and Maryland adds a separate estate tax on top."
    }), "\n", _jsx(_components.p, {
      children: "To estimate the tax on a specific inheritance, use our inheritance tax calculator."
    }), "\n", _jsx(SoftCTA, {
      heading: "Estimate your inheritance tax",
      body: "Pick the state, your relationship, and the amount to see what you would owe.",
      buttonText: "Open the Inheritance Tax Calculator",
      buttonHref: "/inheritance-tax"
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
