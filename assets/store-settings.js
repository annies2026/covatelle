/* Public storefront configuration; never store secrets here. */
window.CV_SETTINGS = {
  "season": "none",
  "announcement": "",
  "contactUrl": "https://m.me/covatellecakes",
  "paymentInstructions": "Payment arrangements will be confirmed by the pastry chef. Do not send payment before confirmation.",
  "productOverrides": {},
  "privileges": [
    {
      "kind": "coupon",
      "color": "white",
      "name": "Pearl Privilege",
      "code": "PEARL",
      "headline": "A personal touch",
      "description": "Request a complimentary digital greeting with a confirmed dessert preorder.",
      "terms": "One digital greeting per confirmed order. No cash value. Printed cards and delivery are separate.",
      "active": true
    },
    {
      "kind": "promo",
      "color": "pink",
      "name": "Blush Pairing",
      "code": "BLUSHPAIR",
      "headline": "Share the sweetness",
      "description": "5% off two or more regular whole bread loaves, up to ₱50.",
      "terms": "Reusable public coupon; excludes ETHERNAL, delivery and other offers. Our pastry chef confirms final order.",
      "active": true
    },
    {
      "kind": "voucher",
      "color": "gold",
      "name": "Gilded Moments",
      "code": "GILDED",
      "headline": "Give a sweet moment",
      "description": "Request a personalized gift voucher quote in ₱500, ₱1,000 or ₱1,500 denominations.",
      "terms": "Inquiry only. Not a purchased or redeemable voucher until issued by the pastry chef. Terms and payment confirmed directly.",
      "active": true
    },
    {
      "kind": "coupon",
      "color": "white",
      "name": "Sweet Welcome",
      "code": "SWEETWELCOME",
      "headline": "A little first sweetness",
      "description": "5% off eligible pâtisserie orders of ₱500 or more, up to ₱75.",
      "terms": "Reusable public coupon; one offer per order. Catering and delivery excluded.",
      "active": true
    },
    {
      "kind": "coupon",
      "color": "pink",
      "name": "Artisan Pair",
      "code": "BREADPAIR",
      "headline": "Better together",
      "description": "5% off two or more regular whole bread loaves, up to ₱50.",
      "terms": "Reusable public coupon; excludes ETHERNAL, catering and delivery. Cannot combine offers.",
      "active": true
    },
    {
      "kind": "coupon",
      "color": "gold",
      "name": "Celebration Savings",
      "code": "SWEET100",
      "headline": "Make occasions sweeter",
      "description": "₱100 off eligible pâtisserie orders of ₱1,500 or more.",
      "terms": "Reusable public coupon; one offer per order. Catering and delivery excluded.",
      "active": true
    }
  ]
};

// Change this selection for the next Cake of the Month. Philippine time.
window.CV_MONTHLY_CAKE={"id":"noir","name":"NOIR","price":799,"startsAt":"2026-12-01T00:00:00+08:00","endsAt":"2027-01-01T00:00:00+08:00","page":"featured-product.html"};
window.CV_MONTHLY_ACTIVE=()=>Date.now()>=Date.parse(CV_MONTHLY_CAKE.startsAt)&&Date.now()<Date.parse(CV_MONTHLY_CAKE.endsAt);
