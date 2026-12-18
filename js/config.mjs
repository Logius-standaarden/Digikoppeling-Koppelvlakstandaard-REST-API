import { loadRespecWithConfiguration } from "https://logius-standaarden.github.io/publicatie/respec/organisation-config.mjs";
import { generateMermaidFigures } from "https://logius-standaarden.github.io/publicatie/respec/plugins/mermaid.mjs";

loadRespecWithConfiguration({
  authors: [ 
      { 
        "company" : "Logius",
        "companyURL" : "https://www.logius.nl",
        "name" : "Peter Haasnoot"
      },
      { 
        "company" : "Logius",
        "companyURL" : "https://www.logius.nl",
        "name" : "Pieter Hering"
      }
    ],
  editors: [ {    
        "company" : "Logius",  
        "companyURL" : "https://www.logius.nl",
        "name" : "Standaardenbeheer"
      } ],
  github: "https://github.com/Logius-standaarden/Digikoppeling-Koppelvlakstandaard-REST-API",
  previousPublishVersion: "3.0.1",
  pubDomain: "dk",
  publishDate: "2026-04-21",
  publishVersion: "4.0.1",
  shortName: "restapi",
  specStatus: "WV",
  specType: "ST",
  localBiblio: {
    "FSC-Core": {
      href: "https://gitdocumentatie.logius.nl/publicatie/fsc/core/2.1.0/", // gebruiken we hier de toekomstige versie 2.1 of huidige 2.0?
      title: "FSC - Core",
      authors: ["Eelco Hotting", "Ronald Koster", "Henk van Maanen", "Niels Dequeker", "Edward van Gelderen", "Pim Gaemers"],
      publisher: "Logius"
      status: "Vastgesteld",
    },
  },
  postProcess: [ generateMermaidFigures ]
});
