import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    p: "p",
    strong: "strong",
    ...props.components
  }, {Callout, ExampleBlock, TableOfContents} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!ExampleBlock) _missingMdxReference("ExampleBlock", true);
  if (!TableOfContents) _missingMdxReference("TableOfContents", true);
  return _jsxs(_Fragment, {
    children: [_jsx(TableOfContents, {
      data: "[\r\n{ \"label\": \"Why the math is not always simple\", \"href\": \"#why-not-simple\" },\r\n{ \"label\": \"The three numbers behind every gain\", \"href\": \"#three-numbers\" },\r\n{ \"label\": \"Cost basis is not always what you paid\", \"href\": \"#cost-basis\" },\r\n{ \"label\": \"A full example, start to finish\", \"href\": \"#full-example\" },\r\n{ \"label\": \"Why holding period matters\", \"href\": \"#holding-period\" },\r\n{ \"label\": \"Why your taxable gain is not always your real profit\", \"href\": \"#real-profit\" },\r\n{ \"label\": \"What happens if you sell at a loss\", \"href\": \"#losses\" },\r\n{ \"label\": \"Why two people can owe different tax on the same profit\", \"href\": \"#two-people\" },\r\n{ \"label\": \"A few situations with their own rules\", \"href\": \"#special-situations\" },\r\n{ \"label\": \"Quick answers\", \"href\": \"#quick-answers\" }\r\n]"
    }), "\n", _jsx(Callout, {
      type: "info",
      title: "Educational note",
      children: _jsx("p", {
        children: "This article provides general educational information only and is not tax, legal, or financial advice. Tax rates, thresholds, and rules change periodically with legislation and inflation adjustments. Confirm current IRS figures and any state-specific rules with a qualified adviser before making decisions."
      })
    }), "\n", _jsx("a", {
      id: "why-not-simple"
    }), "\n", _jsx(_components.p, {
      children: "You buy an investment for one price. Later, you sell it for more. It seems like your tax bill should just be the difference between those two numbers."
    }), "\n", _jsx(_components.p, {
      children: "Sometimes it is. Often it isn't quite that simple. Your cost basis, how long you held the investment, and a few other details can all change the final number. None of this is complicated once you see the pieces laid out. It's just more pieces than most people expect."
    }), "\n", _jsx("a", {
      id: "three-numbers"
    }), "\n", _jsx(_components.h2, {
      id: "the-three-numbers-behind-every-gain",
      children: "The three numbers behind every gain"
    }), "\n", _jsx(_components.p, {
      children: "Nearly every capital gains calculation starts with the same three numbers: what you paid for the asset, what you sold it for, and how long you owned it."
    }), "\n", _jsx(_components.p, {
      children: "The basic formula is:"
    }), "\n", _jsx(ExampleBlock, {
      label: "The basic formula",
      children: _jsx(_components.p, {
        children: "Capital Gain = Sale Price − Adjusted Cost Basis"
      })
    }), "\n", _jsx(_components.p, {
      children: "The holding period doesn't change that gain at all. What it changes is how the gain gets taxed, which we'll come back to in a moment."
    }), "\n", _jsx("a", {
      id: "cost-basis"
    }), "\n", _jsx(_components.h2, {
      id: "cost-basis-isnt-always-what-you-paid",
      children: "Cost basis isn't always what you paid"
    }), "\n", _jsx(_components.p, {
      children: "This is where most of the confusion starts. Cost basis usually begins with your purchase price, but it doesn't always stay there."
    }), "\n", _jsx(_components.p, {
      children: "A few common things can adjust it. Commissions and other acquisition or selling costs you paid can factor in. Major improvements you made to a property, like a renovation, generally get added to your basis. Routine repairs, however, generally do not increase basis, so it's important to distinguish between an improvement that adds lasting value and a repair that simply maintains the property's current condition. Reinvested dividends are another one worth knowing about: if you're enrolled in a dividend reinvestment plan, each reinvested dividend is treated as a small new purchase, and it adds to your overall basis in that investment, the same way buying more shares outright would."
    }), "\n", _jsx(_components.p, {
      children: "All of these adjustments work in your favor. They increase your basis, which lowers the gain you're taxed on, since the government only taxes the actual increase in your investment, not money you already put in."
    }), "\n", _jsx("a", {
      id: "full-example"
    }), "\n", _jsx(_components.h2, {
      id: "a-full-example-start-to-finish",
      children: "A full example, start to finish"
    }), "\n", _jsx(_components.p, {
      children: "Here's how it looks with real numbers."
    }), "\n", _jsxs(ExampleBlock, {
      label: "Example",
      children: [_jsx(_components.p, {
        children: "Say you buy shares for $20,000, and you pay $100 in commissions to buy them. Your adjusted cost basis is $20,100."
      }), _jsx(_components.p, {
        children: "Later, you sell the shares for $32,000, but you pay $150 in commissions to sell. Your sale proceeds, after costs, come to $31,850."
      }), _jsx(_components.p, {
        children: "Subtract your adjusted cost basis from your sale proceeds: $31,850 minus $20,100 leaves a capital gain of $11,750."
      })]
    }), "\n", _jsx(_components.p, {
      children: "That's the whole calculation. The math itself is addition and subtraction. The part that takes more care is making sure you've included every adjustment that actually applies to your basis."
    }), "\n", _jsx("a", {
      id: "holding-period"
    }), "\n", _jsx(_components.h2, {
      id: "why-holding-period-matters",
      children: "Why holding period matters"
    }), "\n", _jsx(_components.p, {
      children: "How long you owned an investment decides which set of tax rules applies to your gain."
    }), "\n", _jsx(_components.p, {
      children: "Generally, if you held the asset for one year or less before selling, the gain is short-term. If you held it for more than one year, the gain is long-term. The gain itself stays exactly the same either way. Only the tax treatment changes."
    }), "\n", _jsx(_components.p, {
      children: "Long-term gains are generally taxed at lower rates than short-term gains under federal rules. For 2026, long-term capital gains are taxed at 0%, 15%, or 20%, depending on your income and filing status. Short-term gains are taxed at your regular income tax rate instead, which can run quite a bit higher. These rates are adjusted periodically for inflation, so confirm current figures with the IRS or a qualified adviser. The exact rate that applies to you depends on details specific to your situation, which is exactly what a calculator is useful for."
    }), "\n", _jsx("a", {
      id: "real-profit"
    }), "\n", _jsx(_components.h2, {
      id: "why-your-taxable-gain-isnt-always-your-real-profit",
      children: "Why your taxable gain isn't always your real profit"
    }), "\n", _jsx(_components.p, {
      children: "Here's something that surprises a lot of people the first time they run the numbers."
    }), "\n", _jsxs(ExampleBlock, {
      label: "Example",
      children: [_jsx(_components.p, {
        children: "Say you bought a property for $100,000. Over the years, you spent $40,000 on real improvements, a new roof, an addition, a major renovation. Later, you sell the property for $170,000."
      }), _jsx(_components.p, {
        children: "Your economic profit, the actual extra money in your pocket, is $30,000: the $170,000 sale price, minus the $100,000 you paid, minus the $40,000 you spent improving it."
      }), _jsx(_components.p, {
        children: "Surprisingly, your taxable gain matches this exact economic profit, $30,000, rather than the raw $70,000 price difference, because the roof and renovation work raised your adjusted cost basis from $100,000 to $140,000. The IRS only taxes the gain above that adjusted basis."
      })]
    }), "\n", _jsx(_components.p, {
      children: "This is exactly why adjusted cost basis matters so much. Skip the adjustment, and you'd think you owe tax on a much bigger number than you actually do."
    }), "\n", _jsx("a", {
      id: "losses"
    }), "\n", _jsx(_components.h2, {
      id: "what-happens-if-you-sell-at-a-loss",
      children: "What happens if you sell at a loss"
    }), "\n", _jsx(_components.p, {
      children: "A lot of people assume a loss just disappears once it happens. It doesn't."
    }), "\n", _jsx(_components.p, {
      children: "If you sell an investment for less than your adjusted cost basis, you have a capital loss. That loss can offset capital gains you had elsewhere, which lowers your overall taxable gain for the year. If your losses are bigger than your gains, up to $3,000 of the remaining loss can offset ordinary income per year under current federal law. This limit may differ under state law, so don't assume the federal figure applies everywhere. Anything left over after that doesn't just vanish either. It generally carries forward, so you can use it in a future year."
    }), "\n", _jsx(_components.p, {
      children: "This is a real and useful part of the tax code, but it has its own detailed rules. Treat this section as an introduction, not a full guide to using losses strategically."
    }), "\n", _jsx("a", {
      id: "two-people"
    }), "\n", _jsx(_components.h2, {
      id: "why-two-people-can-owe-different-tax-on-the-same-profit",
      children: "Why two people can owe different tax on the same profit"
    }), "\n", _jsx(_components.p, {
      children: "This is one of the clearest ways to see how all these pieces fit together."
    }), "\n", _jsxs(ExampleBlock, {
      label: "Example",
      children: [_jsx(_components.p, {
        children: "Picture two people, each with a $15,000 gain on an investment."
      }), _jsx(_components.p, {
        children: "Person A held their investment for 8 months before selling. Because that's a year or less, the gain is short-term, and it gets taxed at their regular income tax rate."
      }), _jsx(_components.p, {
        children: "Person B held a similar investment for 3 years before selling. Because that's more than a year, the gain is long-term, and it gets taxed at the lower long-term rate instead."
      }), _jsx(_components.p, {
        children: "Same profit. Different tax treatment, just because of how long each person waited to sell."
      })]
    }), "\n", _jsx(_components.p, {
      children: "Holding period isn't the only thing that can make two people's tax bills differ on the same size gain. Income level and filing status both affect which rate applies. Some states tax capital gains on top of the federal tax, while others don't tax it at all. And certain sales, like a primary home that qualifies for an exclusion, can reduce or even erase the taxable gain entirely."
    }), "\n", _jsx(_components.p, {
      children: "It's worth knowing this isn't only a federal question. States don't all treat capital gains the same way. Some tax it just like any other income. Others have no state income tax at all, which usually means no state-level capital gains tax either. If you're trying to estimate your full tax bill, not just the federal piece, your state matters just as much as your income and holding period do."
    }), "\n", _jsx("a", {
      id: "special-situations"
    }), "\n", _jsx(_components.h2, {
      id: "a-few-situations-with-their-own-rules",
      children: "A few situations with their own rules"
    }), "\n", _jsx(_components.p, {
      children: "A handful of situations come up often enough that they're worth knowing exist, even though each one has its own detailed rules beyond what we can cover here."
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Selling inherited property."
      }), " When you inherit an asset, your cost basis is generally adjusted to the asset's value at the time you inherited it, a rule often called a stepped-up basis. In many cases, this can significantly reduce the taxable gain if you sell soon after inheriting. However, not every inherited asset receives a stepped-up basis, for example, certain assets held in irrevocable trusts or subject to special tax rules may be treated differently. If you're dealing with an inherited asset, confirm the basis rules that apply with a tax professional."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Selling your primary home."
      }), " Many homeowners can exclude a portion of their gain when selling a primary residence, as long as they meet IRS requirements around ownership and how long they lived there. Under current federal rules, qualifying single filers may exclude up to $250,000 of gain, and qualifying married couples filing jointly may exclude up to $500,000. This exclusion is a major reason many home sales don't trigger much, or any, capital gains tax."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Receiving property as a gift."
      }), " Property you receive as a gift generally keeps the original giver's cost basis, rather than resetting to the value on the day you received it. That's a different rule than inherited property, which is exactly why it's worth knowing the two aren't treated the same."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Crypto and other digital assets."
      }), " The IRS generally treats cryptocurrency as property, not currency, for tax purposes. That means selling, trading, or otherwise disposing of crypto can trigger a capital gain or loss, calculated the same basic way as a stock sale."]
    }), "\n", _jsx(_components.p, {
      children: "Each of these has real complexity behind it. The goal here is awareness, knowing these special rules exist so you know to look closer when one applies to you, not a full guide to any single one."
    }), "\n", _jsx("a", {
      id: "quick-answers"
    }), "\n", _jsx(_components.h2, {
      id: "quick-answers",
      children: "Quick answers"
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Do you pay capital gains tax if you don't sell?"
      }), " Generally no. Gains are usually taxed when you actually sell or otherwise dispose of an asset, not while you're simply holding it and its value goes up on paper."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "What if I sell at a loss?"
      }), " A capital loss can offset gains you had elsewhere, and within IRS limits, up to $3,000 per year can offset ordinary income at the federal level."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Does reinvesting the money avoid the tax?"
      }), " Usually no. Simply reinvesting your sale proceeds into something else doesn't eliminate the tax on the original sale for most investments."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Do states tax capital gains?"
      }), " Some do, taxing it like ordinary income. Others don't, often because they have no state income tax at all. It varies a lot by state."]
    }), "\n", _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Can home improvements reduce the tax when I sell?"
      }), " Often yes, since qualifying improvements generally increase your cost basis, which lowers your taxable gain when you sell. Routine repairs generally don't count."]
    }), "\n", _jsx(_components.h2, {
      id: "the-bottom-line",
      children: "The bottom line"
    }), "\n", _jsx(_components.p, {
      children: "Most capital gains calculations follow the same basic path. Start with your adjusted cost basis. Subtract it from your sale proceeds to get your gain. Then figure out whether that gain is short-term or long-term, since that decides how it's taxed."
    }), "\n", _jsx(_components.p, {
      children: "The math itself is usually simple addition and subtraction. The part that takes real care is making sure you've got the right numbers in the first place, especially your adjusted basis."
    }), "\n", _jsxs(_components.p, {
      children: ["Once you understand how the calculation works, our ", _jsx(_components.a, {
        href: "/capital-gains",
        children: "Capital Gains Tax Calculator"
      }), " can give you a starting estimate based on your own numbers, your income, your state, and your holding period."]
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
