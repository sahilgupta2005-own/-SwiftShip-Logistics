const data = {
  "groups": {
    "SS-1001": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1001",
          "promised": "2026-12-01 12:00:00",
          "rate": "$305.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$2,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-1-0",
          "order": "SS-1001",
          "status": "PickedUp",
          "time": "2026-11-30 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-1-1",
          "order": "SS-1001",
          "status": "InTransit",
          "time": "2026-12-01 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-1-2",
          "order": "SS-1001",
          "status": "Delivered",
          "time": "2026-12-01 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$1,255.00",
          "carrier": "Beacon",
          "id": "INV-1001",
          "order": "SS-1001",
          "time": "2026-12-01 21:00:00",
          "usd": "$1,255.00"
        }
      ]
    },
    "SS-1002": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1002",
          "promised": "2026-12-01 12:00:00",
          "rate": "$310.00",
          "status": "Cancelled",
          "tier": "Standard",
          "value": "$2,200.00"
        }
      ],
      "events": [],
      "bills": [
        {
          "amount": "USD 310",
          "carrier": "Cobalt",
          "id": "INV-1002",
          "order": "SS-1002",
          "time": "2026-12-01 21:00:00",
          "usd": "$310.00"
        }
      ]
    },
    "SS-1003": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1003",
          "promised": "2026-12-02 12:00:00",
          "rate": "$315.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$2,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-3-0",
          "order": "SS-1003",
          "status": "PickedUp",
          "time": "2026-12-01 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-3-1",
          "order": "SS-1003",
          "status": "InTransit",
          "time": "2026-12-02 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-3-2",
          "order": "SS-1003",
          "status": "Delivered",
          "time": "2026-12-02 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$315.00",
          "carrier": "Atlas",
          "id": "INV-1003",
          "order": "SS-1003",
          "time": "2026-12-02 21:00:00",
          "usd": "$315.00"
        },
        {
          "amount": "$315.00",
          "carrier": "Atlas",
          "id": "INV-1003B",
          "order": "SS-1003",
          "time": "2026-12-02 21:00:00",
          "usd": "$315.00"
        }
      ]
    },
    "SS-1004": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1004",
          "promised": "2026-12-02 12:00:00",
          "rate": "$320.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$2,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-4-0",
          "order": "SS-1004",
          "status": "PickedUp",
          "time": "2026-12-01 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-4-1",
          "order": "SS-1004",
          "status": "InTransit",
          "time": "2026-12-02 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-4-2",
          "order": "SS-1004",
          "status": "Delivered",
          "time": "2026-12-02 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 1100",
          "carrier": "Beacon",
          "id": "INV-1004",
          "order": "SS-1004",
          "time": "2026-12-02 21:00:00",
          "usd": "$1,100.00"
        }
      ]
    },
    "SS-1005": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1005",
          "promised": "2026-12-03 12:00:00",
          "rate": "$325.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$2,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-5-0",
          "order": "SS-1005",
          "status": "PickedUp",
          "time": "2026-12-02 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-5-1",
          "order": "SS-1005",
          "status": "InTransit",
          "time": "2026-12-03 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-5-2",
          "order": "SS-1005",
          "status": "Delivered",
          "time": "2026-12-03 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$325.00",
          "carrier": "Cobalt",
          "id": "INV-1005",
          "order": "SS-1005",
          "time": "2026-12-03 21:00:00",
          "usd": "$325.00"
        }
      ]
    },
    "SS-1006": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1006",
          "promised": "2026-12-03 12:00:00",
          "rate": "$330.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$2,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-6-0",
          "order": "SS-1006",
          "status": "PickedUp",
          "time": "2026-12-02 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-6-1",
          "order": "SS-1006",
          "status": "InTransit",
          "time": "2026-12-03 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-6-2",
          "order": "SS-1006",
          "status": "Delivered",
          "time": "2026-12-03 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 330",
          "carrier": "Atlas",
          "id": "INV-1006",
          "order": "SS-1006",
          "time": "2026-12-03 21:00:00",
          "usd": "$330.00"
        }
      ]
    },
    "SS-1007": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1007",
          "promised": "2026-12-04 12:00:00",
          "rate": "$335.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$2,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-7-0",
          "order": "SS-1007",
          "status": "PickedUp",
          "time": "2026-11-30 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-7-1",
          "order": "SS-1007",
          "status": "InTransit",
          "time": "2026-11-30 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$335.00",
          "carrier": "Beacon",
          "id": "INV-1007",
          "order": "SS-1007",
          "time": "2026-12-04 21:00:00",
          "usd": "$335.00"
        }
      ]
    },
    "SS-1008": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1008",
          "promised": "2026-12-31 12:00:00",
          "rate": "$340.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$2,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-8-0",
          "order": "SS-1008",
          "status": "PickedUp",
          "time": "2026-12-27 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-8-1",
          "order": "SS-1008",
          "status": "InTransit",
          "time": "2026-12-27 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 340",
          "carrier": "Cobalt",
          "id": "INV-1008",
          "order": "SS-1008",
          "time": "2026-12-30 18:00:00",
          "usd": "$340.00"
        }
      ]
    },
    "SS-1009": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1009",
          "promised": "2026-12-31 12:00:00",
          "rate": "$345.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$2,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-9-0",
          "order": "SS-1009",
          "status": "PickedUp",
          "time": "2026-12-27 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-9-1",
          "order": "SS-1009",
          "status": "InTransit",
          "time": "2026-12-27 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$345.00",
          "carrier": "Atlas",
          "id": "INV-1009",
          "order": "SS-1009",
          "time": "2026-12-30 18:00:00",
          "usd": "$345.00"
        }
      ]
    },
    "SS-1010": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1010",
          "promised": "2026-12-31 12:00:00",
          "rate": "$350.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$3,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-10-0",
          "order": "SS-1010",
          "status": "PickedUp",
          "time": "2026-12-27 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-10-1",
          "order": "SS-1010",
          "status": "InTransit",
          "time": "2026-12-27 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 350",
          "carrier": "Beacon",
          "id": "INV-1010",
          "order": "SS-1010",
          "time": "2026-12-30 18:00:00",
          "usd": "$350.00"
        }
      ]
    },
    "SS-1011": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1011",
          "promised": "2026-12-06 12:00:00",
          "rate": "$355.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$3,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-11-0",
          "order": "SS-1011",
          "status": "PickedUp",
          "time": "2026-12-05 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-11-1",
          "order": "SS-1011",
          "status": "InTransit",
          "time": "2026-12-06 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-11-2",
          "order": "SS-1011",
          "status": "Delivered",
          "time": "2026-12-06 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$355.00",
          "carrier": "Cobalt",
          "id": "INV-1011",
          "order": "SS-1011",
          "time": "2026-12-06 21:00:00",
          "usd": "$355.00"
        }
      ]
    },
    "SS-1012": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1012",
          "promised": "2026-12-06 12:00:00",
          "rate": "$360.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$3,200.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-12-0",
          "order": "SS-1012",
          "status": "PickedUp",
          "time": "2026-12-05 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-12-1",
          "order": "SS-1012",
          "status": "InTransit",
          "time": "2026-12-06 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-12-2",
          "order": "SS-1012",
          "status": "Delivered",
          "time": "2026-12-06 11:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-12-3",
          "order": "SS-1012",
          "status": "InTransit",
          "time": "2026-12-06 13:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 360",
          "carrier": "Atlas",
          "id": "INV-1012",
          "order": "SS-1012",
          "time": "2026-12-06 21:00:00",
          "usd": "$360.00"
        }
      ]
    },
    "SS-1013": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1013",
          "promised": "2026-12-07 12:00:00",
          "rate": "$365.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$3,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-13-0",
          "order": "SS-1013",
          "status": "PickedUp",
          "time": "2026-12-06 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-13-1",
          "order": "SS-1013",
          "status": "InTransit",
          "time": "2026-12-07 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-13-2",
          "order": "SS-1013",
          "status": "Delivered",
          "time": "2026-12-07 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$625.00",
          "carrier": "Beacon",
          "id": "INV-1013",
          "order": "SS-1013",
          "time": "2026-12-07 21:00:00",
          "usd": "$625.00"
        }
      ]
    },
    "SS-1014": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1014",
          "promised": "2026-12-07 12:00:00",
          "rate": "$370.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$3,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-14-0",
          "order": "SS-1014",
          "status": "PickedUp",
          "time": "2026-12-06 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-14-1",
          "order": "SS-1014",
          "status": "InTransit",
          "time": "2026-12-07 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-14-2",
          "order": "SS-1014",
          "status": "Delivered",
          "time": "2026-12-07 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "EUR 336.36",
          "carrier": "Cobalt",
          "id": "INV-1014",
          "order": "SS-1014",
          "time": "2026-12-07 21:00:00",
          "usd": "$370.00"
        }
      ]
    },
    "SS-1015": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1015",
          "promised": "2026-12-08 12:00:00",
          "rate": "$375.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$3,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-15-0",
          "order": "SS-1015",
          "status": "PickedUp",
          "time": "2026-12-07 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-15-1",
          "order": "SS-1015",
          "status": "InTransit",
          "time": "2026-12-08 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-15-2",
          "order": "SS-1015",
          "status": "Delivered",
          "time": "2026-12-08 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "375.50",
          "carrier": "Atlas",
          "id": "INV-1015",
          "order": "SS-1015",
          "time": "2026-12-08 21:00:00",
          "usd": "$375.50"
        }
      ]
    },
    "SS-1016": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1016",
          "promised": "2026-12-08 12:00:00",
          "rate": "$380.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$3,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-16-0",
          "order": "SS-1016",
          "status": "PickedUp",
          "time": "2026-12-07 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-16-1",
          "order": "SS-1016",
          "status": "InTransit",
          "time": "2026-12-08 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-16-2",
          "order": "SS-1016",
          "status": "Delivered",
          "time": "2026-12-08 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 380",
          "carrier": "Beacon",
          "id": "INV-1016",
          "order": "SS-1016",
          "time": "2026-12-08 21:00:00",
          "usd": "$380.00"
        }
      ]
    },
    "SS-1017": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1017",
          "promised": "2026-12-09 12:00:00",
          "rate": "$385.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$3,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-17-0",
          "order": "SS-1017",
          "status": "PickedUp",
          "time": "2026-12-08 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-17-1",
          "order": "SS-1017",
          "status": "InTransit",
          "time": "2026-12-09 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-17-2",
          "order": "SS-1017",
          "status": "Delivered",
          "time": "2026-12-09 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$385.00",
          "carrier": "Cobalt",
          "id": "INV-1017",
          "order": "SS-1017",
          "time": "2026-12-09 21:00:00",
          "usd": "$385.00"
        }
      ]
    },
    "SS-1018": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1018",
          "promised": "2026-12-09 12:00:00",
          "rate": "$390.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$3,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-18-0",
          "order": "SS-1018",
          "status": "PickedUp",
          "time": "2026-12-08 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-18-1",
          "order": "SS-1018",
          "status": "InTransit",
          "time": "2026-12-09 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-18-2",
          "order": "SS-1018",
          "status": "Delivered",
          "time": "2026-12-09 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 390",
          "carrier": "Atlas",
          "id": "INV-1018",
          "order": "SS-1018",
          "time": "2026-12-09 21:00:00",
          "usd": "$390.00"
        }
      ]
    },
    "SS-1019": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1019",
          "promised": "2026-12-10 12:00:00",
          "rate": "$395.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$3,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-19-0",
          "order": "SS-1019",
          "status": "PickedUp",
          "time": "2026-12-09 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-19-1",
          "order": "SS-1019",
          "status": "InTransit",
          "time": "2026-12-10 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-19-2",
          "order": "SS-1019",
          "status": "Delivered",
          "time": "2026-12-10 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$395.00",
          "carrier": "Beacon",
          "id": "INV-1019",
          "order": "SS-1019",
          "time": "2026-12-10 21:00:00",
          "usd": "$395.00"
        }
      ]
    },
    "SS-1020": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1020",
          "promised": "2026-12-10 12:00:00",
          "rate": "$400.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$4,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-20-0",
          "order": "SS-1020",
          "status": "PickedUp",
          "time": "2026-12-09 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-20-1",
          "order": "SS-1020",
          "status": "InTransit",
          "time": "2026-12-10 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-20-2",
          "order": "SS-1020",
          "status": "Delivered",
          "time": "2026-12-10 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 400",
          "carrier": "Cobalt",
          "id": "INV-1020",
          "order": "SS-1020",
          "time": "2026-12-10 21:00:00",
          "usd": "$400.00"
        }
      ]
    },
    "SS-1021": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1021",
          "promised": "2026-12-11 12:00:00",
          "rate": "$405.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$4,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-21-0",
          "order": "SS-1021",
          "status": "PickedUp",
          "time": "2026-12-10 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-21-1",
          "order": "SS-1021",
          "status": "InTransit",
          "time": "2026-12-11 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-21-2",
          "order": "SS-1021",
          "status": "Delivered",
          "time": "2026-12-11 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$405.00",
          "carrier": "Atlas",
          "id": "INV-1021",
          "order": "SS-1021",
          "time": "2026-12-11 21:00:00",
          "usd": "$405.00"
        }
      ]
    },
    "SS-1022": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1022",
          "promised": "2026-12-11 12:00:00",
          "rate": "$410.00",
          "status": "Cancelled",
          "tier": "Standard",
          "value": "$4,200.00"
        }
      ],
      "events": [],
      "bills": [
        {
          "amount": "USD 410",
          "carrier": "Beacon",
          "id": "INV-1022",
          "order": "SS-1022",
          "time": "2026-12-11 21:00:00",
          "usd": "$410.00"
        }
      ]
    },
    "SS-1023": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1023",
          "promised": "2026-12-12 12:00:00",
          "rate": "$415.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$4,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-23-0",
          "order": "SS-1023",
          "status": "PickedUp",
          "time": "2026-12-11 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-23-1",
          "order": "SS-1023",
          "status": "InTransit",
          "time": "2026-12-12 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-23-2",
          "order": "SS-1023",
          "status": "Delivered",
          "time": "2026-12-12 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$505.00",
          "carrier": "Cobalt",
          "id": "INV-1023",
          "order": "SS-1023",
          "time": "2026-12-12 21:00:00",
          "usd": "$505.00"
        }
      ]
    },
    "SS-1024": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1024",
          "promised": "2026-12-12 12:00:00",
          "rate": "$420.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$4,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-24-0",
          "order": "SS-1024",
          "status": "PickedUp",
          "time": "2026-12-11 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-24-1",
          "order": "SS-1024",
          "status": "InTransit",
          "time": "2026-12-12 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-24-2",
          "order": "SS-1024",
          "status": "Delivered",
          "time": "2026-12-12 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 420",
          "carrier": "Atlas",
          "id": "INV-1024",
          "order": "SS-1024",
          "time": "2026-12-12 21:00:00",
          "usd": "$420.00"
        }
      ]
    },
    "SS-1025": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1025",
          "promised": "2026-12-13 12:00:00",
          "rate": "$425.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$4,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-25-0",
          "order": "SS-1025",
          "status": "PickedUp",
          "time": "2026-12-12 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-25-1",
          "order": "SS-1025",
          "status": "InTransit",
          "time": "2026-12-13 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-25-2",
          "order": "SS-1025",
          "status": "Delivered",
          "time": "2026-12-13 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$425.00",
          "carrier": "Beacon",
          "id": "INV-1025",
          "order": "SS-1025",
          "time": "2026-12-13 21:00:00",
          "usd": "$425.00"
        }
      ]
    },
    "SS-1026": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1026",
          "promised": "2026-12-13 12:00:00",
          "rate": "$430.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$4,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-26-0",
          "order": "SS-1026",
          "status": "PickedUp",
          "time": "2026-12-12 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-26-1",
          "order": "SS-1026",
          "status": "InTransit",
          "time": "2026-12-13 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-26-2",
          "order": "SS-1026",
          "status": "Delivered",
          "time": "2026-12-13 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 430",
          "carrier": "Cobalt",
          "id": "INV-1026",
          "order": "SS-1026",
          "time": "2026-12-13 21:00:00",
          "usd": "$430.00"
        }
      ]
    },
    "SS-1027": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1027",
          "promised": "2026-12-14 12:00:00",
          "rate": "$435.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$4,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-27-0",
          "order": "SS-1027",
          "status": "PickedUp",
          "time": "2026-12-13 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-27-1",
          "order": "SS-1027",
          "status": "InTransit",
          "time": "2026-12-14 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-27-2",
          "order": "SS-1027",
          "status": "Delivered",
          "time": "2026-12-14 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$435.00",
          "carrier": "Atlas",
          "id": "INV-1027",
          "order": "SS-1027",
          "time": "2026-12-14 21:00:00",
          "usd": "$435.00"
        }
      ]
    },
    "SS-1028": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1028",
          "promised": "2026-12-14 12:00:00",
          "rate": "$440.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$4,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-28-0",
          "order": "SS-1028",
          "status": "PickedUp",
          "time": "2026-12-13 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-28-1",
          "order": "SS-1028",
          "status": "InTransit",
          "time": "2026-12-14 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-28-2",
          "order": "SS-1028",
          "status": "Delivered",
          "time": "2026-12-14 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 440",
          "carrier": "Beacon",
          "id": "INV-1028",
          "order": "SS-1028",
          "time": "2026-12-14 21:00:00",
          "usd": "$440.00"
        }
      ]
    },
    "SS-1029": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1029",
          "promised": "2026-12-15 12:00:00",
          "rate": "$445.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$4,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-29-0",
          "order": "SS-1029",
          "status": "PickedUp",
          "time": "2026-12-14 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-29-1",
          "order": "SS-1029",
          "status": "InTransit",
          "time": "2026-12-15 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-29-2",
          "order": "SS-1029",
          "status": "Delivered",
          "time": "2026-12-15 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$445.00",
          "carrier": "Cobalt",
          "id": "INV-1029",
          "order": "SS-1029",
          "time": "2026-12-15 21:00:00",
          "usd": "$445.00"
        }
      ]
    },
    "SS-1030": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1030",
          "promised": "2026-12-15 12:00:00",
          "rate": "$450.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$5,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-30-0",
          "order": "SS-1030",
          "status": "PickedUp",
          "time": "2026-12-14 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-30-1",
          "order": "SS-1030",
          "status": "InTransit",
          "time": "2026-12-15 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-30-2",
          "order": "SS-1030",
          "status": "Delivered",
          "time": "2026-12-15 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 450",
          "carrier": "Atlas",
          "id": "INV-1030",
          "order": "SS-1030",
          "time": "2026-12-15 21:00:00",
          "usd": "$450.00"
        }
      ]
    },
    "SS-1031": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1031",
          "promised": "2026-12-16 12:00:00",
          "rate": "$455.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$5,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-31-0",
          "order": "SS-1031",
          "status": "PickedUp",
          "time": "2026-12-15 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-31-1",
          "order": "SS-1031",
          "status": "InTransit",
          "time": "2026-12-16 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-31-2",
          "order": "SS-1031",
          "status": "Delivered",
          "time": "2026-12-16 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$455.00",
          "carrier": "Beacon",
          "id": "INV-1031",
          "order": "SS-1031",
          "time": "2026-12-16 21:00:00",
          "usd": "$455.00"
        }
      ]
    },
    "SS-1032": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1032",
          "promised": "2026-12-16 12:00:00",
          "rate": "$460.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$5,200.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-32-0",
          "order": "SS-1032",
          "status": "PickedUp",
          "time": "2026-12-15 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-32-1",
          "order": "SS-1032",
          "status": "InTransit",
          "time": "2026-12-16 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-32-2",
          "order": "SS-1032",
          "status": "Delivered",
          "time": "2026-12-16 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 565",
          "carrier": "Cobalt",
          "id": "INV-1032",
          "order": "SS-1032",
          "time": "2026-12-16 21:00:00",
          "usd": "$565.00"
        }
      ]
    },
    "SS-1033": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1033",
          "promised": "2026-12-17 12:00:00",
          "rate": "$465.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$5,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-33-0",
          "order": "SS-1033",
          "status": "PickedUp",
          "time": "2026-12-16 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-33-1",
          "order": "SS-1033",
          "status": "InTransit",
          "time": "2026-12-17 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-33-2",
          "order": "SS-1033",
          "status": "Delivered",
          "time": "2026-12-17 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$465.00",
          "carrier": "Atlas",
          "id": "INV-1033",
          "order": "SS-1033",
          "time": "2026-12-17 21:00:00",
          "usd": "$465.00"
        }
      ]
    },
    "SS-1034": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1034",
          "promised": "2026-12-17 12:00:00",
          "rate": "$470.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$5,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-34-0",
          "order": "SS-1034",
          "status": "PickedUp",
          "time": "2026-12-16 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-34-1",
          "order": "SS-1034",
          "status": "InTransit",
          "time": "2026-12-17 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-34-2",
          "order": "SS-1034",
          "status": "Delivered",
          "time": "2026-12-17 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 470",
          "carrier": "Beacon",
          "id": "INV-1034",
          "order": "SS-1034",
          "time": "2026-12-17 21:00:00",
          "usd": "$470.00"
        }
      ]
    },
    "SS-1035": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1035",
          "promised": "2026-12-18 12:00:00",
          "rate": "$475.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$5,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-35-0",
          "order": "SS-1035",
          "status": "PickedUp",
          "time": "2026-12-17 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-35-1",
          "order": "SS-1035",
          "status": "InTransit",
          "time": "2026-12-18 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-35-2",
          "order": "SS-1035",
          "status": "Delivered",
          "time": "2026-12-18 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$475.00",
          "carrier": "Cobalt",
          "id": "INV-1035",
          "order": "SS-1035",
          "time": "2026-12-18 21:00:00",
          "usd": "$475.00"
        }
      ]
    },
    "SS-1036": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1036",
          "promised": "2026-12-18 12:00:00",
          "rate": "$480.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$5,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-36-0",
          "order": "SS-1036",
          "status": "PickedUp",
          "time": "2026-12-17 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-36-1",
          "order": "SS-1036",
          "status": "InTransit",
          "time": "2026-12-18 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-36-2",
          "order": "SS-1036",
          "status": "Delivered",
          "time": "2026-12-18 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 480",
          "carrier": "Atlas",
          "id": "INV-1036",
          "order": "SS-1036",
          "time": "2026-12-18 21:00:00",
          "usd": "$480.00"
        }
      ]
    },
    "SS-1037": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1037",
          "promised": "2026-12-19 12:00:00",
          "rate": "$485.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$5,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-37-0",
          "order": "SS-1037",
          "status": "PickedUp",
          "time": "2026-12-18 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-37-1",
          "order": "SS-1037",
          "status": "InTransit",
          "time": "2026-12-19 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-37-2",
          "order": "SS-1037",
          "status": "Delivered",
          "time": "2026-12-19 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$485.00",
          "carrier": "Beacon",
          "id": "INV-1037",
          "order": "SS-1037",
          "time": "2026-12-19 21:00:00",
          "usd": "$485.00"
        }
      ]
    },
    "SS-1038": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1038",
          "promised": "2026-12-19 12:00:00",
          "rate": "$490.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$5,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-38-0",
          "order": "SS-1038",
          "status": "PickedUp",
          "time": "2026-12-18 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-38-1",
          "order": "SS-1038",
          "status": "InTransit",
          "time": "2026-12-19 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-38-2",
          "order": "SS-1038",
          "status": "Delivered",
          "time": "2026-12-19 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 490",
          "carrier": "Cobalt",
          "id": "INV-1038",
          "order": "SS-1038",
          "time": "2026-12-19 21:00:00",
          "usd": "$490.00"
        }
      ]
    },
    "SS-1039": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1039",
          "promised": "2026-12-20 12:00:00",
          "rate": "$495.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$5,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-39-0",
          "order": "SS-1039",
          "status": "PickedUp",
          "time": "2026-12-19 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-39-1",
          "order": "SS-1039",
          "status": "InTransit",
          "time": "2026-12-20 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-39-2",
          "order": "SS-1039",
          "status": "Delivered",
          "time": "2026-12-20 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$495.00",
          "carrier": "Atlas",
          "id": "INV-1039",
          "order": "SS-1039",
          "time": "2026-12-20 21:00:00",
          "usd": "$495.00"
        }
      ]
    },
    "SS-1040": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1040",
          "promised": "2026-12-20 12:00:00",
          "rate": "$500.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$6,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-40-0",
          "order": "SS-1040",
          "status": "PickedUp",
          "time": "2026-12-19 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-40-1",
          "order": "SS-1040",
          "status": "InTransit",
          "time": "2026-12-20 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-40-2",
          "order": "SS-1040",
          "status": "Delivered",
          "time": "2026-12-20 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 500",
          "carrier": "Beacon",
          "id": "INV-1040",
          "order": "SS-1040",
          "time": "2026-12-20 21:00:00",
          "usd": "$500.00"
        }
      ]
    },
    "SS-1041": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1041",
          "promised": "2026-12-21 12:00:00",
          "rate": "$505.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$6,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-41-0",
          "order": "SS-1041",
          "status": "PickedUp",
          "time": "2026-12-20 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-41-1",
          "order": "SS-1041",
          "status": "InTransit",
          "time": "2026-12-21 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-41-2",
          "order": "SS-1041",
          "status": "Delivered",
          "time": "2026-12-21 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$505.00",
          "carrier": "Cobalt",
          "id": "INV-1041",
          "order": "SS-1041",
          "time": "2026-12-21 21:00:00",
          "usd": "$505.00"
        },
        {
          "amount": "$505.00",
          "carrier": "Cobalt",
          "id": "INV-1041B",
          "order": "SS-1041",
          "time": "2026-12-21 21:00:00",
          "usd": "$505.00"
        }
      ]
    },
    "SS-1042": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1042",
          "promised": "2026-12-21 12:00:00",
          "rate": "$510.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$6,200.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-42-0",
          "order": "SS-1042",
          "status": "PickedUp",
          "time": "2026-12-20 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-42-1",
          "order": "SS-1042",
          "status": "InTransit",
          "time": "2026-12-21 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-42-2",
          "order": "SS-1042",
          "status": "Delivered",
          "time": "2026-12-21 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 510",
          "carrier": "Atlas",
          "id": "INV-1042",
          "order": "SS-1042",
          "time": "2026-12-21 21:00:00",
          "usd": "$510.00"
        }
      ]
    },
    "SS-1043": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1043",
          "promised": "2026-12-22 12:00:00",
          "rate": "$515.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$6,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-43-0",
          "order": "SS-1043",
          "status": "PickedUp",
          "time": "2026-12-21 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-43-1",
          "order": "SS-1043",
          "status": "InTransit",
          "time": "2026-12-22 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-43-2",
          "order": "SS-1043",
          "status": "Delivered",
          "time": "2026-12-22 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$515.00",
          "carrier": "Beacon",
          "id": "INV-1043",
          "order": "SS-1043",
          "time": "2026-12-22 21:00:00",
          "usd": "$515.00"
        }
      ]
    },
    "SS-1044": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1044",
          "promised": "2026-12-22 12:00:00",
          "rate": "$520.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$6,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-44-0",
          "order": "SS-1044",
          "status": "PickedUp",
          "time": "2026-12-21 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-44-1",
          "order": "SS-1044",
          "status": "InTransit",
          "time": "2026-12-22 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-44-2",
          "order": "SS-1044",
          "status": "Delivered",
          "time": "2026-12-22 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 520",
          "carrier": "Cobalt",
          "id": "INV-1044",
          "order": "SS-1044",
          "time": "2026-12-22 21:00:00",
          "usd": "$520.00"
        }
      ]
    },
    "SS-1045": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1045",
          "promised": "2026-12-23 12:00:00",
          "rate": "$525.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$6,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-45-0",
          "order": "SS-1045",
          "status": "PickedUp",
          "time": "2026-12-22 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-45-1",
          "order": "SS-1045",
          "status": "InTransit",
          "time": "2026-12-23 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-45-2",
          "order": "SS-1045",
          "status": "Delivered",
          "time": "2026-12-23 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$525.00",
          "carrier": "Atlas",
          "id": "INV-1045",
          "order": "SS-1045",
          "time": "2026-12-23 21:00:00",
          "usd": "$525.00"
        }
      ]
    },
    "SS-1046": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1046",
          "promised": "2026-12-23 12:00:00",
          "rate": "$530.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$6,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-46-0",
          "order": "SS-1046",
          "status": "PickedUp",
          "time": "2026-12-22 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-46-1",
          "order": "SS-1046",
          "status": "InTransit",
          "time": "2026-12-23 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-46-2",
          "order": "SS-1046",
          "status": "Delivered",
          "time": "2026-12-23 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 530",
          "carrier": "Beacon",
          "id": "INV-1046",
          "order": "SS-1046",
          "time": "2026-12-23 21:00:00",
          "usd": "$530.00"
        }
      ]
    },
    "SS-1047": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1047",
          "promised": "2026-12-24 12:00:00",
          "rate": "$535.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$6,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-47-0",
          "order": "SS-1047",
          "status": "PickedUp",
          "time": "2026-12-23 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-47-1",
          "order": "SS-1047",
          "status": "InTransit",
          "time": "2026-12-24 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-47-2",
          "order": "SS-1047",
          "status": "Delivered",
          "time": "2026-12-24 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$535.00",
          "carrier": "Cobalt",
          "id": "INV-1047",
          "order": "SS-1047",
          "time": "2026-12-24 21:00:00",
          "usd": "$535.00"
        }
      ]
    },
    "SS-1048": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1048",
          "promised": "2026-12-24 12:00:00",
          "rate": "$540.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$6,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-48-0",
          "order": "SS-1048",
          "status": "PickedUp",
          "time": "2026-12-23 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-48-1",
          "order": "SS-1048",
          "status": "InTransit",
          "time": "2026-12-24 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-48-2",
          "order": "SS-1048",
          "status": "Delivered",
          "time": "2026-12-24 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 540",
          "carrier": "Atlas",
          "id": "INV-1048",
          "order": "SS-1048",
          "time": "2026-12-24 21:00:00",
          "usd": "$540.00"
        }
      ]
    },
    "SS-1049": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1049",
          "promised": "2026-12-25 12:00:00",
          "rate": "$545.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$6,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-49-0",
          "order": "SS-1049",
          "status": "PickedUp",
          "time": "2026-12-24 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-49-1",
          "order": "SS-1049",
          "status": "InTransit",
          "time": "2026-12-25 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-49-2",
          "order": "SS-1049",
          "status": "Delivered",
          "time": "2026-12-25 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$545.00",
          "carrier": "Beacon",
          "id": "INV-1049",
          "order": "SS-1049",
          "time": "2026-12-25 21:00:00",
          "usd": "$545.00"
        }
      ]
    },
    "SS-1050": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1050",
          "promised": "2026-12-25 12:00:00",
          "rate": "$550.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$7,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-50-0",
          "order": "SS-1050",
          "status": "PickedUp",
          "time": "2026-12-24 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-50-1",
          "order": "SS-1050",
          "status": "InTransit",
          "time": "2026-12-25 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-50-2",
          "order": "SS-1050",
          "status": "Delivered",
          "time": "2026-12-25 18:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 550",
          "carrier": "Cobalt",
          "id": "INV-1050",
          "order": "SS-1050",
          "time": "2026-12-25 21:00:00",
          "usd": "$550.00"
        }
      ]
    },
    "SS-1051": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1051",
          "promised": "2026-12-26 12:00:00",
          "rate": "$555.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$7,100.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-51-0",
          "order": "SS-1051",
          "status": "PickedUp",
          "time": "2026-12-25 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-51-1",
          "order": "SS-1051",
          "status": "InTransit",
          "time": "2026-12-26 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-51-2",
          "order": "SS-1051",
          "status": "Delivered",
          "time": "2026-12-26 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$695.00",
          "carrier": "Atlas",
          "id": "INV-1051",
          "order": "SS-1051",
          "time": "2026-12-26 21:00:00",
          "usd": "$695.00"
        }
      ]
    },
    "SS-1052": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1052",
          "promised": "2026-12-26 12:00:00",
          "rate": "$560.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$7,200.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-52-0",
          "order": "SS-1052",
          "status": "PickedUp",
          "time": "2026-12-25 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-52-1",
          "order": "SS-1052",
          "status": "InTransit",
          "time": "2026-12-26 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-52-2",
          "order": "SS-1052",
          "status": "Delivered",
          "time": "2026-12-26 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 560",
          "carrier": "Beacon",
          "id": "INV-1052",
          "order": "SS-1052",
          "time": "2026-12-26 21:00:00",
          "usd": "$560.00"
        }
      ]
    },
    "SS-1053": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1053",
          "promised": "2026-12-27 12:00:00",
          "rate": "$565.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$7,300.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-53-0",
          "order": "SS-1053",
          "status": "PickedUp",
          "time": "2026-12-26 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-53-1",
          "order": "SS-1053",
          "status": "InTransit",
          "time": "2026-12-27 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-53-2",
          "order": "SS-1053",
          "status": "Delivered",
          "time": "2026-12-27 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$565.00",
          "carrier": "Cobalt",
          "id": "INV-1053",
          "order": "SS-1053",
          "time": "2026-12-27 21:00:00",
          "usd": "$565.00"
        }
      ]
    },
    "SS-1054": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1054",
          "promised": "2026-12-27 12:00:00",
          "rate": "$570.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$7,400.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-54-0",
          "order": "SS-1054",
          "status": "PickedUp",
          "time": "2026-12-26 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-54-1",
          "order": "SS-1054",
          "status": "InTransit",
          "time": "2026-12-27 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-54-2",
          "order": "SS-1054",
          "status": "Delivered",
          "time": "2026-12-27 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 570",
          "carrier": "Atlas",
          "id": "INV-1054",
          "order": "SS-1054",
          "time": "2026-12-27 21:00:00",
          "usd": "$570.00"
        }
      ]
    },
    "SS-1055": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1055",
          "promised": "2026-12-28 12:00:00",
          "rate": "$575.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$7,500.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-55-0",
          "order": "SS-1055",
          "status": "PickedUp",
          "time": "2026-12-27 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-55-1",
          "order": "SS-1055",
          "status": "InTransit",
          "time": "2026-12-28 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-55-2",
          "order": "SS-1055",
          "status": "Delivered",
          "time": "2026-12-28 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$575.00",
          "carrier": "Beacon",
          "id": "INV-1055",
          "order": "SS-1055",
          "time": "2026-12-28 21:00:00",
          "usd": "$575.00"
        }
      ]
    },
    "SS-1056": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1056",
          "promised": "2026-12-28 12:00:00",
          "rate": "$580.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$7,600.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-56-0",
          "order": "SS-1056",
          "status": "PickedUp",
          "time": "2026-12-27 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-56-1",
          "order": "SS-1056",
          "status": "InTransit",
          "time": "2026-12-28 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-56-2",
          "order": "SS-1056",
          "status": "Delivered",
          "time": "2026-12-28 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 580",
          "carrier": "Cobalt",
          "id": "INV-1056",
          "order": "SS-1056",
          "time": "2026-12-28 21:00:00",
          "usd": "$580.00"
        }
      ]
    },
    "SS-1057": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1057",
          "promised": "2026-12-29 12:00:00",
          "rate": "$585.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$7,700.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-57-0",
          "order": "SS-1057",
          "status": "PickedUp",
          "time": "2026-12-28 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-57-1",
          "order": "SS-1057",
          "status": "InTransit",
          "time": "2026-12-29 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-57-2",
          "order": "SS-1057",
          "status": "Delivered",
          "time": "2026-12-29 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$585.00",
          "carrier": "Atlas",
          "id": "INV-1057",
          "order": "SS-1057",
          "time": "2026-12-29 21:00:00",
          "usd": "$585.00"
        }
      ]
    },
    "SS-1058": {
      "orders": [
        {
          "carrier": "Beacon",
          "order": "SS-1058",
          "promised": "2026-12-29 12:00:00",
          "rate": "$590.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$7,800.00"
        }
      ],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-58-0",
          "order": "SS-1058",
          "status": "PickedUp",
          "time": "2026-12-28 12:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-58-1",
          "order": "SS-1058",
          "status": "InTransit",
          "time": "2026-12-29 00:00:00"
        },
        {
          "carrier": "Beacon",
          "id": "EV-58-2",
          "order": "SS-1058",
          "status": "Delivered",
          "time": "2026-12-29 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 590",
          "carrier": "Beacon",
          "id": "INV-1058",
          "order": "SS-1058",
          "time": "2026-12-29 21:00:00",
          "usd": "$590.00"
        }
      ]
    },
    "SS-1059": {
      "orders": [
        {
          "carrier": "Cobalt",
          "order": "SS-1059",
          "promised": "2026-12-30 12:00:00",
          "rate": "$595.00",
          "status": "Active",
          "tier": "Enterprise",
          "value": "$7,900.00"
        }
      ],
      "events": [
        {
          "carrier": "Cobalt",
          "id": "EV-59-0",
          "order": "SS-1059",
          "status": "PickedUp",
          "time": "2026-12-29 12:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-59-1",
          "order": "SS-1059",
          "status": "InTransit",
          "time": "2026-12-30 00:00:00"
        },
        {
          "carrier": "Cobalt",
          "id": "EV-59-2",
          "order": "SS-1059",
          "status": "Delivered",
          "time": "2026-12-30 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "$595.00",
          "carrier": "Cobalt",
          "id": "INV-1059",
          "order": "SS-1059",
          "time": "2026-12-30 18:00:00",
          "usd": "$595.00"
        }
      ]
    },
    "SS-1060": {
      "orders": [
        {
          "carrier": "Atlas",
          "order": "SS-1060",
          "promised": "2026-12-30 12:00:00",
          "rate": "$600.00",
          "status": "Active",
          "tier": "Standard",
          "value": "$8,000.00"
        }
      ],
      "events": [
        {
          "carrier": "Atlas",
          "id": "EV-60-0",
          "order": "SS-1060",
          "status": "PickedUp",
          "time": "2026-12-29 12:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-60-1",
          "order": "SS-1060",
          "status": "InTransit",
          "time": "2026-12-30 00:00:00"
        },
        {
          "carrier": "Atlas",
          "id": "EV-60-2",
          "order": "SS-1060",
          "status": "Delivered",
          "time": "2026-12-30 11:00:00"
        }
      ],
      "bills": [
        {
          "amount": "USD 600",
          "carrier": "Atlas",
          "id": "INV-1060",
          "order": "SS-1060",
          "time": "2026-12-30 18:00:00",
          "usd": "$600.00"
        }
      ]
    },
    "SS-9999": {
      "orders": [],
      "events": [
        {
          "carrier": "Beacon",
          "id": "EV-X",
          "order": "SS-9999",
          "status": "PickedUp",
          "time": "2026-11-30 12:00:00"
        }
      ],
      "bills": []
    },
    "SS-9998": {
      "orders": [],
      "events": [],
      "bills": [
        {
          "amount": "USD 185",
          "carrier": "Cobalt",
          "id": "INV-X",
          "order": "SS-9998",
          "time": "2026-12-01 21:00:00",
          "usd": "$185.00"
        }
      ]
    }
  },
  "cases": [
    {
      "order": "SS-1001",
      "carrier": "Beacon",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 95000,
      "money": "$950.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1001"
    },
    {
      "order": "SS-1004",
      "carrier": "Beacon",
      "tier": "Standard",
      "kind": "Billing overcharge",
      "risk": 78000,
      "money": "$780.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1004"
    },
    {
      "order": "SS-1041",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 50500,
      "money": "$505.00",
      "why": "Second invoice for one shipment",
      "ref": "INV-1041B"
    },
    {
      "order": "SS-1022",
      "carrier": "Beacon",
      "tier": "Standard",
      "kind": "Billing overcharge",
      "risk": 41000,
      "money": "$410.00",
      "why": "Cancelled shipment",
      "ref": "INV-1022"
    },
    {
      "order": "SS-1029",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 40000,
      "money": "$400.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1035",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 40000,
      "money": "$400.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1017",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 37000,
      "money": "$370.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1050",
      "carrier": "Cobalt",
      "tier": "Standard",
      "kind": "SLA breach",
      "risk": 35000,
      "money": "$350.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1003",
      "carrier": "Atlas",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 31500,
      "money": "$315.00",
      "why": "Second invoice for one shipment",
      "ref": "INV-1003B"
    },
    {
      "order": "SS-1002",
      "carrier": "Cobalt",
      "tier": "Standard",
      "kind": "Billing overcharge",
      "risk": 31000,
      "money": "$310.00",
      "why": "Cancelled shipment",
      "ref": "INV-1002"
    },
    {
      "order": "SS-1011",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 31000,
      "money": "$310.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1042",
      "carrier": "Atlas",
      "tier": "Standard",
      "kind": "SLA breach",
      "risk": 31000,
      "money": "$310.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1007",
      "carrier": "Beacon",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 27000,
      "money": "$270.00",
      "why": "Past promise, undelivered",
      "ref": ""
    },
    {
      "order": "SS-1013",
      "carrier": "Beacon",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 26000,
      "money": "$260.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1013"
    },
    {
      "order": "SS-1005",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 25000,
      "money": "$250.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-1001",
      "carrier": "Beacon",
      "tier": "Enterprise",
      "kind": "SLA breach",
      "risk": 21000,
      "money": "$210.00",
      "why": "Delivered late",
      "ref": ""
    },
    {
      "order": "SS-9998",
      "carrier": "Cobalt",
      "tier": "Unknown",
      "kind": "Orphan or conflict",
      "risk": 18500,
      "money": "$185.00",
      "why": "No matching ERP order",
      "ref": "INV-X"
    },
    {
      "order": "SS-1051",
      "carrier": "Atlas",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 14000,
      "money": "$140.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1051"
    },
    {
      "order": "SS-1032",
      "carrier": "Cobalt",
      "tier": "Standard",
      "kind": "Billing overcharge",
      "risk": 10500,
      "money": "$105.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1032"
    },
    {
      "order": "SS-1023",
      "carrier": "Cobalt",
      "tier": "Enterprise",
      "kind": "Billing overcharge",
      "risk": 9000,
      "money": "$90.00",
      "why": "Charge exceeds contract",
      "ref": "INV-1023"
    },
    {
      "order": "SS-1007",
      "carrier": "Beacon",
      "tier": "Enterprise",
      "kind": "Stalled shipment",
      "risk": 7500,
      "money": "$75.00",
      "why": "No scan for over 48 hours",
      "ref": "EV-7-1"
    },
    {
      "order": "SS-1008",
      "carrier": "Cobalt",
      "tier": "Standard",
      "kind": "Stalled shipment",
      "risk": 7500,
      "money": "$75.00",
      "why": "No scan for over 48 hours",
      "ref": "EV-8-1"
    },
    {
      "order": "SS-1009",
      "carrier": "Atlas",
      "tier": "Enterprise",
      "kind": "Stalled shipment",
      "risk": 7500,
      "money": "$75.00",
      "why": "No scan for over 48 hours",
      "ref": "EV-9-1"
    },
    {
      "order": "SS-1010",
      "carrier": "Beacon",
      "tier": "Standard",
      "kind": "Stalled shipment",
      "risk": 7500,
      "money": "$75.00",
      "why": "No scan for over 48 hours",
      "ref": "EV-10-1"
    },
    {
      "order": "SS-1012",
      "carrier": "Atlas",
      "tier": "Standard",
      "kind": "Orphan or conflict",
      "risk": 0,
      "money": "$0.00",
      "why": "Movement after delivery",
      "ref": "EV-12-3"
    },
    {
      "order": "SS-9999",
      "carrier": "Beacon",
      "tier": "Unknown",
      "kind": "Orphan or conflict",
      "risk": 0,
      "money": "$0.00",
      "why": "No matching ERP order",
      "ref": "EV-X"
    }
  ],
  "quarantine": [
    [
      "orders",
      "Missing or unknown carrier code",
      "{\"carrier\": \"\", \"order\": \"SS-1061\", \"promised\": \"2026-12-01 12:00\", \"rate\": 310, \"status\": \"Active\", \"tier\": \"Standard\", \"value\": 2200}"
    ],
    [
      "orders",
      "Invalid UTC timestamp '31/02/2026 12:00'",
      "{\"carrier\": \"Atlas\", \"order\": \"SS-1062\", \"promised\": \"31/02/2026 12:00\", \"rate\": 315, \"status\": \"Active\", \"tier\": \"Enterprise\", \"value\": 2300}"
    ],
    [
      "bills",
      "Invalid or unsupported amount 'USD ??'",
      "{\"amount\": \"USD ??\", \"carrier\": \"Atlas\", \"id\": \"INV-Y\", \"order\": \"SS-1003\", \"time\": \"2026-12-02 21:00:00\"}"
    ]
  ],
  "stats": {
    "total": "$7,220.00",
    "late": 9,
    "active": 58,
    "rate": "15.5%",
    "over": 10,
    "types": {
      "Billing overcharge": "$3,865.00",
      "SLA breach": "$2,870.00",
      "Stalled shipment": "$300.00",
      "Orphan or conflict": "$185.00"
    },
    "carriers": {
      "Cobalt": "$3,350.00",
      "Beacon": "$3,030.00",
      "Atlas": "$840.00"
    }
  }
}