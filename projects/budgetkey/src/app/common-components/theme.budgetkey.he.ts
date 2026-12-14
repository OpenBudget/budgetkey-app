export const DEFAULT_THEME: any={
  "themeId": "budgetkey",
  "siteUrl": "https://next.obudget.org",
  "siteLogo": "budgetkey.svg",
  "siteName": "מפתח התקציב",
  "searchPlaceholder": "חפשו הכל... סעיף תקציבי, ארגון, אדם או כל דבר אחר העולה על דעתכם..",
  "searchBarConfig": [
    {
      "id": "all",
      "name": "הכל",
      "types": ["all"],
      "placeholder": "חפשו הכל... סעיף תקציבי, ארגון, אדם או כל דבר אחר העולה על דעתכם...",
      "main": true
    },
    {
      "id": "budget",
      "name": "סעיפים תקציביים",
      "description": "סעיפי הוצאות המופיעים בתקציב המדינה, משנת 1997 ועד התקציב הנוכחי.",
      "types": ["budget"],
      "placeholder": "חפשו שמות של סעיפים ותקנות תקציביות...",
      "defaultTerm": "משרד",
      "filters": {
        "func_cls_title_1__not": "הכנסות"
      },
      "filterMenu": [
        {
          "id": "kind",
          "display": "סוג הסעיף",
          "options": [
            {
              "id": "all",
              "display": "כל רמות התקציב"
            },
            {
              "id": "covid19",
              "display": "קופסאות הקורונה",
              "filters": {
                "covid19_expenses_revised__gt": 0,
                "depth": 4
              }
            },
            {
              "id": "ministries",
              "display": "משרדי ממשלה",
              "filters": {
                "depth": 1
              }
            },
            {
              "id": "func",
              "display": "אשכולות נושאיים",
              "filters": {
                "depth__lt": 0
              }
            },
            {
              "id": "programs",
              "display": "תכניות תקציביות",
              "filters": {
                "depth": 3
              }
            },
            {
              "id": "regulations",
              "display": "רק תקנות תקציביות",
              "filters": {
                "depth": 4
              }
            }
          ]
        },
        {
          "id": "fiscal-year",
          "display": "שנת התקציב",
          "options": [
            {
              "id": "all",
              "display": "כל שנות התקציב"
            },
            {
              "id": "latest",
              "display": "שנת התקציב הנוכחית",
              "filters": {
                "year": 2026
              }
            }
          ]
        }
      ]
    },
    {
      "id": "revenues",
      "name": "הכנסות המדינה",
      "description": "סעיפי הכנסות כפי שמופיעים בתקציב המדינה.",
      "types": ["budget"],
      "placeholder": "חפשו שמות של סעיפי הכנסה...",
      "filters": {
        "func_cls_title_1": "הכנסות"
      }
    },
    {
      "id": "muni_budgets",
      "name": "תקציבי רשויות",
      "description": "סעיפי הכנסות והוצאות בתקציבים הרגילים של הרשויות המקומיות.",
      "types": [
        "muni_budgets"
      ],
      "placeholder": "חפשו סעיפים בתקציבי הרשויות המקומיות...",
      "filterMenu": [
        {
          "id": "direction",
          "display": "סוג סעיף",
          "options": [
            {
              "id": "all",
              "display": "הכנסות והוצאות"
            },
            {
              "id": "expenditure",
              "display": "הוצאות",
              "filters": {
                "direction": "expenditure"
              }
            },
            {
              "id": "revenue",
              "display": "הכנסות",
              "filters": {
                "direction": "revenue"
              }
            }
          ]
        },
        {
          "id": "muni",
          "display": "רשות מקומית",
          "options": [
            {
              "id": "all",
              "display": "כל הרשויות"
            }
          ],
          "dynamicOptions": {
            "query": "SELECT muni_code AS id, muni_name AS display FROM muni_budgets GROUP BY 1, 2 ORDER BY 2",
            "filterField": "muni_code"
          }
        }
      ]
    },
    {
      "id": "entities",
      "name": "ארגונים",
      "description": "עמותות, חברות פרטיות וארגונים אחרים, חלקם מקיימים קשרים כספיים עם הממשלה.",
      "types": ["entities"],
      "placeholder": "חפשו פרטים של חברות, עמותות וארגונים אחרים...",
      "filterMenu": [
        {
          "id": "entity_kind",
          "display": "סוג הארגון",
          "options": [
            {
              "id": "all",
              "display": "כל סוגי הארגונים"
            },
            {
              "id": "companies",
              "display": "חברות",
              "filters": {
                "kind": "company"
              }
            },
            {
              "id": "associations",
              "display": "עמותות וחל״צ",
              "filters": {
                "kind": "association"
              }
            },
            {
              "id": "municipalities",
              "display": "רשויות מקומיות",
              "filters": {
                "kind": "municipality"
              }
            },
            {
              "id": "other",
              "display": "ארגונים אחרים",
              "filters": {
                "kind__not": ["company", "association", "municipality"]
              }
            }
          ]
        },
        {
          "id": "public_funds",
          "display": "כספי מדינה",
          "options": [
            {
              "id": "all",
              "display": "ללא הגבלה"
            },
            {
              "id": "supported",
              "display": "קיבלו תמיכה ממשלתית",
              "filters": {
                "received_amount_supports__gt": 0
              }
            },
            {
              "id": "contracted",
              "display": "סיפקו שירותים לממשלה",
              "filters": {
                "received_amount_contracts__gt": 0
              }
            },
            {
              "id": "both",
              "display": "גם וגם",
              "filters": {
                "received_amount_supports__gt": 0,
                "received_amount_contracts__gt": 0
              }
            }
          ]
        }
      ]
    },
    {
      "id": "national-budget-changes",
      "name": "שינויים תקציביים",
      "description": "שינויים בתקציב המדינה המתרחשים במהלך השנה.",
      "types": ["national-budget-changes"],
      "placeholder": "חפשו פרטים על שינויים תקציביים...",
      "filterMenu": [
        {
          "id": "fiscal-year",
          "display": "בשנת התקציב",
          "options":[
            {
              "id": "all",
              "display": "כל שנות התקציב"
            },
            {
              "id": "2026",
              "display": "2026",
              "filters": {
                "year": 2026
              }
            },
            {
              "id": "2025",
              "display": "2025",
              "filters": {
                "year": 2025
              }                
            },
            {
              "id": "2024",
              "display": "2024",
              "filters": {
                "year": 2024
              }                
            },
            {
              "id": "2023",
              "display": "2023",
              "filters": {
                "year": 2023
              }                
            },
            {
              "id": "2022",
              "display": "2022",
              "filters": {
                "year": 2022
              }                
            },
            {
              "id": "2021",
              "display": "2021",
              "filters": {
                "year": 2021
              }
            },
            {
              "id": "2020",
              "display": "2020",
              "filters": {
                "year": 2020
              }
            },
            {
              "id": "2019",
              "display": "2019",
              "filters": {
                "year": 2019
              }
            },
            {
              "id": "2018",
              "display": "2018",
              "filters": {
                "year": 2018
              }
            },
            {
              "id": "2017",
              "display": "2017",
              "filters": {
                "year": 2017
              }
            },
            {
              "id": "2016",
              "display": "2016",
              "filters": {
                "year": 2016
              }
            },
            {
              "id": "2015",
              "display": "2015",
              "filters": {
                "year": 2015
              }
            },
            {
              "id": "2014",
              "display": "2014",
              "filters": {
                "year": 2014
              }
            },
            {
              "id": "2013",
              "display": "2013",
              "filters": {
                "year": 2013
              }
            },
            {
              "id": "2012",
              "display": "2012",
              "filters": {
                "year": 2012
              }
            },
            {
              "id": "2011",
              "display": "2011",
              "filters": {
                "year": 2011
              }
            }
          ]
        },
        {
          "id": "pending",
          "display": "סטטוס",
          "options": [
            {
              "id": "all",
              "display": "כל ההעברות"
            },
            {
              "id": "pending",
              "display": "ממתינות לאישור",
              "filters": {
                "is_pending": true
              }
            }
          ]
        }
      ]
    },
    {
      "id": "expenses",
      "name": "הוצאות",
      "description": "רכש ותמיכות מן המדינה לעמותות, ספקים, רשויות מקומיות וגופים נוספים.",
      "types": ["support_programs", "contract-spending"],
      "placeholder": "חפשו פרטים על הוצאות...",
      "filterMenu": [
        {
          "id": "kind",
          "display": "סוג ההוצאה",
          "options": [
            {
              "id": "all",
              "display": "הכל"
            },
            {
              "id": "supports",
              "display": "תמיכות תקציביות",
              "filters": {
                "_type": "supports"
              }
            },
            {
              "id": "contract",
              "display": "התקשרויות רכש",
              "filters": {
                "_type": "contract-spending"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "support_criteria",
      "name": "מבחני תמיכה",
      "description": "מבחנים וקריטריונים לתמיכה של המדינה בגופים",
      "types": ["support_criteria"],
      "placeholder": "חפשו פרטים על מבחני תמיכה..."
    },
    {
      "id": "procurement",
      "name": "מכרזים וקולות קוראים",
      "description": "מכרזים שהמדינה עורכת לקניית סחורות ושירותים וקולות קוראים לתמיכות ומיזמים..",
      "types": ["tenders", "calls_for_bids", "muni_tenders"],
      "placeholder": "חפשו פרטים על מכרזים, פטורים ממכרז וקולות קוראים...",
      "filterMenu": [
        {
          "id": "tender_type",
          "display": "סוג התהליך",
          "options": [
            {
              "id": "all",
              "display": "הכל"
            },
            {
              "id": "tenders",
              "display": "מכרזים",
              "filters": {
                "_type": "tenders",
                "tender_type": ["office", "central"]
              }
            },
            {
              "id": "exemptions",
              "display": "בקשות פטור ממכרז",
              "filters": {
                "_type": "tenders",
                "tender_type": ["exemptions"]
              }
            },
            {
              "id": "calls_for_bids",
              "display": "קולות קוראים",
              "filters": {
                "_type": "calls_for_bids"
              }
            },
            {
              "id": "municipal",
              "display": "מכרזים מוניציפליים",
              "filters": {
                "_type": "muni_tenders"
              }
            }
          ]
        },
        {
          "id": "status",
          "display": "סטטוס",
          "options": [
            {
              "id": "all",
              "display": "הכל"
            },
            {
              "id": "open",
              "display": "פתוח להגשת הצעות",
              "filters": [
                {
                  "_type": "tenders",
                  "tender_type__not": "exemptions",
                  "claim_date__gte": "now"
                },
                {
                  "_type": "tenders",
                  "tender_type__not": "exemptions",
                  "simple_decision": "פתוח"
                },
                {
                  "_type": "calls_for_bids",
                  "decision": "פתוח"
                },
                {
                  "_type": "calls_for_bids",
                  "claim_date__gte": "now"
                },
                {
                  "_type": "muni_tenders",
                  "claim_date__gte": "now"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "people",
      "name": "שמות",
      "description": "שמות של פרטים המלוקטים ממקורות המידע השונים שלנו.",
      "types": ["people"],
      "placeholder": "חפשו שמות של אנשים מתוך מאגר הנתונים שלנו..."
    },
    {
      "id": "gov_decisions",
      "name": "החלטות ממשלה",
      "description": "החלטות ממשלה, מסמכי מדיניות ופרסומים נוספים.",
      "types": ["gov_decisions"],
      "placeholder": "חפשו החלטות ופרסומי ממשלה..."
    },
    {
      "id": "analysis",
      "name": "ניתוחים",
      "description": "ניתוחים של פעילות הממשלה ותקציבה בנושאים שונים, שנכתבו בעזרת בינה מלאכותית על סמך הנתונים.",
      "types": ["analysis"],
      "placeholder": "חפשו ניתוחים לפי נושא...",
      "filterMenu": [
        {
          "id": "topic",
          "display": "נושא",
          "options": [
            {
              "id": "all",
              "display": "כל הנושאים"
            }
          ],
          "dynamicOptions": {
            "labels": "analysis-categories",
            "filterField": "category"
          }
        }
      ]
    },
    {
      "id": "state_comptroller",
      "name": "דוחות מבקר המדינה",
      "description": "דוחות הביקורת של מבקר המדינה משנת 2000 ואילך: הממצאים, ההמלצות ותגובות הגופים המבוקרים.",
      "types": ["state_comptroller_audits"],
      "placeholder": "חפשו דוחות ביקורת לפי נושא או גוף מבוקר...",
      "filterMenu": [
        {
          "id": "publication_type",
          "display": "סוג הדוח",
          "options": [
            {
              "id": "all",
              "display": "כל הדוחות"
            },
            {
              "id": "annual",
              "display": "דוחות שנתיים",
              "filters": {"publication_type": "annual"}
            },
            {
              "id": "special",
              "display": "דוחות מיוחדים",
              "filters": {"publication_type": "special"}
            },
            {
              "id": "follow_up",
              "display": "ביקורות מעקב",
              "filters": {"follow_up": "follow_up_audit"}
            }
          ]
        },
        {
          "id": "domain",
          "display": "תחום",
          "options": [
            {
              "id": "all",
              "display": "כל התחומים"
            }
          ],
          "dynamicOptions": {
            "query": "SELECT key AS id, label AS display FROM state_comptroller_taxonomy WHERE axis = 'domain' ORDER BY display_order",
            "filterField": "domains"
          }
        },
        {
          "id": "lens",
          "display": "סוג הליקוי",
          "options": [
            {
              "id": "all",
              "display": "כל הסוגים"
            }
          ],
          "dynamicOptions": {
            "query": "SELECT key AS id, label AS display FROM state_comptroller_taxonomy WHERE axis = 'lens' ORDER BY display_order",
            "filterField": "lenses"
          }
        },
        {
          "id": "event",
          "display": "דוח מיוחד",
          "options": [
            {
              "id": "all",
              "display": "כל הדוחות"
            }
          ],
          "dynamicOptions": {
            "query": "SELECT event AS id, short_name AS display FROM state_comptroller_dash_events WHERE n_chapters > 1 ORDER BY last_published DESC",
            "filterField": "event"
          }
        }
      ]
    },
    {
      "id": "activities",
      "name": "שירותים ופרויקטים",
      "description": "פעילויות המבוצעות על ידי המדינה.",
      "types": ["activities"],
      "placeholder": "חפשו שמות של שירותים חברתיים או פרויקטים...",
      "filterMenu": [
        {
          "id": "publisher",
          "display": "משרד ממשלתי",
          "options": [
            {
              "id": "all",
              "display": "כולם"
            },
            {
              "id": "health",
              "display": "משרד הבריאות",
              "filters": {
                "publisher_name": "משרד הבריאות"
              }
            },
            {
              "id": "education",
              "display": "משרד החינוך",
              "filters": {
                "publisher_name": "משרד החינוך"
              }
            },
            {
              "id": "welfare",
              "display": "משרד הרווחה",
              "filters": {
                "publisher_name": "משרד הרווחה"
              }
            },
            {
              "id": "immigration",
              "display": "משרד העליה והקליטה",
              "filters": {
                "publisher_name": "משרד העליה והקליטה"
              }
            }
          ]
        }
      ]
    }
  ],
  "headerLinks": [
    {
      "href": "/about/",
      "title": "מי אנחנו"
    },
    {
      "href": "/about/mcp",
      "title": "התחברו בעזרת AI"
    },
    {
      "href": "https://www.jgive.com/new/he/ils/donation-targets/3268#donation-modal",
      "title": "תרמו לנו"
    }
  ],
  "userGroup": true,
  "footerLinks": [
    {
      "href": "/about",
      "title": "אודות"
    },
    {
      "href": "/about#team",
      "title": "הצוות"
    },
    {
      "href": "https://github.com/OpenBudget/BudgetKey/blob/master/documentation/UsingTheAPI.md",
      "title": "API"
    },
    {
      "href": "https://next.obudget.org/datapackages/sitemaps/sitemap.html",
      "title": "מפת האתר"
    },
    {
      "href": "http://www.hasadna.org.il/%d7%a6%d7%95%d7%a8-%d7%a7%d7%a9%d7%a8/",
      "title": "צרו קשר"
    },
    {
      "href": "https://github.com/OpenBudget/BudgetKey/issues/new",
      "title": "דווחו על תקלה"
    },
    {
      "href": "/about#privacy",
      "title": "מדיניות פרטיות"
    },
    {
      "href": "https://www.jgive.com/new/he/ils/donation-targets/3268#donation-modal",
      "title": "תרמו לנו"
    },
    {
      "href": "/socialmap?theme=socialmap",
      "title": "המפה החברתית"
    },
    {
      "href": "https://next.obudget.org/govbuy/",
      "title": "רכש פתוח"
    }
  ]
};
