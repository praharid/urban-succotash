/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-editorial.js
  function parse(element, { document }) {
    const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');
    const description = element.querySelector('p.subheading, p[class*="subheading"], .subheading');
    const buttonGroup = element.querySelector(".button-group");
    const ctaLinks = buttonGroup ? Array.from(buttonGroup.querySelectorAll('a.button, a[class*="button"]')) : Array.from(element.querySelectorAll('a.button, a[class*="button"]'));
    const imageGrid = element.querySelectorAll(".grid-layout.grid-gap-xs img, .grid-layout img.cover-image");
    const images = imageGrid.length > 0 ? Array.from(imageGrid) : Array.from(element.querySelectorAll('img.cover-image, img[class*="cover"]'));
    const cells = [];
    if (images.length > 0) {
      const imageContainer = document.createElement("div");
      images.forEach((img) => {
        imageContainer.appendChild(img.cloneNode(true));
      });
      cells.push([imageContainer]);
    }
    const contentContainer = document.createElement("div");
    if (heading) contentContainer.appendChild(heading);
    if (description) contentContainer.appendChild(description);
    if (ctaLinks.length > 0) {
      const btnContainer = document.createElement("p");
      ctaLinks.forEach((link) => btnContainer.appendChild(link));
      contentContainer.appendChild(btnContainer);
    }
    cells.push([contentContainer]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-editorial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse2(element, { document }) {
    const image = element.querySelector('img.cover-image, img[class*="cover"], img[class*="aspect"]');
    const breadcrumbs = element.querySelector(".breadcrumbs");
    const heading = element.querySelector("h2.h2-heading, h2, h1, h3");
    const rightColumn = element.querySelector(".grid-layout > div:nth-child(2), .grid-gap-lg > div:nth-child(2)");
    const rightCell = [];
    if (breadcrumbs) {
      const breadcrumbLinks = Array.from(breadcrumbs.querySelectorAll("a.text-link, a"));
      if (breadcrumbLinks.length > 0) {
        const breadcrumbContainer = document.createElement("p");
        breadcrumbLinks.forEach((link, index) => {
          if (index > 0) {
            breadcrumbContainer.append(document.createTextNode(" > "));
          }
          breadcrumbContainer.append(link);
        });
        rightCell.push(breadcrumbContainer);
      }
    }
    if (heading) {
      rightCell.push(heading);
    }
    if (rightColumn) {
      const authorName = rightColumn.querySelector('.utility-text-black, [class*="text-black"]');
      const dateSpan = rightColumn.querySelector('.utility-text-secondary, [class*="text-secondary"]');
      if (authorName) {
        const authorP = document.createElement("p");
        authorP.textContent = `By ${authorName.textContent.trim()}`;
        rightCell.push(authorP);
      }
      const dateContainer = rightColumn.querySelector(".utility-margin-top-0-5rem, .flex-horizontal:last-child");
      if (dateContainer) {
        const dateTexts = Array.from(dateContainer.querySelectorAll("span"));
        if (dateTexts.length > 0) {
          const dateP = document.createElement("p");
          dateP.textContent = dateTexts.map((s) => s.textContent.trim()).join(" ");
          rightCell.push(dateP);
        }
      }
    }
    const leftCell = [];
    if (image) {
      leftCell.push(image);
    }
    const cells = [
      [leftCell, rightCell]
    ];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    const imageItems = element.querySelectorAll(":scope .utility-aspect-1x1 img.cover-image, :scope .utility-aspect-1x1 img");
    const cells = [];
    imageItems.forEach((img) => {
      cells.push([img]);
    });
    if (cells.length === 0) {
      const fallbackImages = element.querySelectorAll("img");
      fallbackImages.forEach((img) => {
        cells.push([img]);
      });
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabPanes = element.querySelectorAll(".tab-pane");
    const tabButtons = element.querySelectorAll(".tab-menu-link");
    const cells = [];
    tabPanes.forEach((pane, index) => {
      let tabLabel;
      if (tabButtons[index]) {
        const nameEl = tabButtons[index].querySelector("strong");
        tabLabel = nameEl ? nameEl.textContent.trim() : `Tab ${index + 1}`;
      } else {
        const nameInPane = pane.querySelector(".paragraph-xl.utility-margin-bottom-0 strong, .paragraph-xl strong");
        tabLabel = nameInPane ? nameInPane.textContent.trim() : `Tab ${index + 1}`;
      }
      const contentContainer = document.createElement("div");
      const img = pane.querySelector("img.cover-image");
      if (img) {
        const imgClone = img.cloneNode(true);
        contentContainer.appendChild(imgClone);
      }
      const nameDiv = pane.querySelector(".paragraph-xl.utility-margin-bottom-0");
      if (nameDiv) {
        const namePara = document.createElement("p");
        const nameStrong = document.createElement("strong");
        const nameText = nameDiv.querySelector("strong");
        nameStrong.textContent = nameText ? nameText.textContent.trim() : "";
        namePara.appendChild(nameStrong);
        contentContainer.appendChild(namePara);
      }
      const gridContent = pane.querySelector(".grid-layout > div:nth-child(2)");
      if (gridContent) {
        const roleDiv = gridContent.querySelector(":scope > div > div:not(.paragraph-xl)");
        if (roleDiv && roleDiv.textContent.trim()) {
          const rolePara = document.createElement("p");
          rolePara.textContent = roleDiv.textContent.trim();
          contentContainer.appendChild(rolePara);
        }
      }
      const quotePara = pane.querySelector("p.paragraph-xl");
      if (quotePara) {
        const quoteClone = document.createElement("p");
        quoteClone.textContent = quotePara.textContent.trim();
        contentContainer.appendChild(quoteClone);
      }
      cells.push([tabLabel, contentContainer]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document }) {
    if (!element.isConnected) return;
    const parent = element.parentElement;
    const allCards = parent ? Array.from(parent.querySelectorAll(":scope > a.article-card, :scope > .article-card")) : [element];
    const cards = allCards.length > 0 ? allCards : [element];
    const cells = [];
    cards.forEach((card) => {
      const image = card.querySelector(".article-card-image img, img.cover-image, img");
      const tag = card.querySelector(".article-card-meta .tag, .tag");
      const date = card.querySelector(".article-card-meta .paragraph-sm, .article-card-meta span:not(.tag)");
      const heading = card.querySelector('h3, h4, .h4-heading, [class*="heading"]');
      const href = card.getAttribute("href") || card.href;
      const contentCell = [];
      if (tag) {
        const tagEl = document.createElement("p");
        tagEl.textContent = tag.textContent.trim();
        contentCell.push(tagEl);
      }
      if (date) {
        const dateEl = document.createElement("p");
        dateEl.textContent = date.textContent.trim();
        contentCell.push(dateEl);
      }
      if (heading) {
        const headingEl = document.createElement("h3");
        headingEl.textContent = heading.textContent.trim();
        contentCell.push(headingEl);
      }
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = heading ? heading.textContent.trim() : "Read more";
        contentCell.push(link);
      }
      const imageCell = image ? [image] : [];
      cells.push([imageCell, contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    cards.forEach((card) => {
      if (card !== element && card.isConnected) {
        card.remove();
      }
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const faqItems = element.querySelectorAll("details.faq-item, details");
    const cells = [];
    faqItems.forEach((item) => {
      const questionSpan = item.querySelector("summary span, summary");
      const questionText = questionSpan ? questionSpan.textContent.trim() : "";
      const answerDiv = item.querySelector(".faq-answer, summary ~ div");
      const answerElements = [];
      if (answerDiv) {
        const children = answerDiv.querySelectorAll("p, ul, ol, a, h1, h2, h3, h4, h5, h6");
        if (children.length > 0) {
          children.forEach((child) => answerElements.push(child));
        } else {
          const p = document.createElement("p");
          p.textContent = answerDiv.textContent.trim();
          answerElements.push(p);
        }
      }
      if (questionText) {
        const questionEl = document.createElement("p");
        questionEl.textContent = questionText;
        const answerCell = answerElements.length > 0 ? answerElements : [""];
        cells.push([questionEl, answerCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    const bgImage = element.querySelector('img.cover-image, img[class*="cover"], img[class*="background"], img.utility-overlay');
    const heading = element.querySelector('h2.h1-heading, h1, h2, [class*="heading"]');
    const description = element.querySelector('p.subheading, p[class*="subheading"], .card-body p, .utility-text-on-overlay p');
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a.button, .button-group a, a.button.inverse-button, a.button"));
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentWrapper = document.createElement("div");
    if (heading) contentWrapper.append(heading);
    if (description) contentWrapper.append(description);
    if (ctaLinks.length > 0) ctaLinks.forEach((link) => contentWrapper.append(link));
    if (contentWrapper.childNodes.length > 0) {
      cells.push([contentWrapper]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, ["a.skip-link"]);
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [".navbar", "footer.footer", ".breadcrumbs"]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var H2 = { before: "beforeTransform", after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const document = element.ownerDocument;
      const directChildren = Array.from(element.children);
      const remainingSections = sections.slice(1);
      const mappedSections = [];
      for (let i = 0; i < remainingSections.length && i < directChildren.length; i++) {
        mappedSections.push({ section: remainingSections[i], el: directChildren[i] });
      }
      for (let i = mappedSections.length - 1; i >= 0; i--) {
        const { section, el } = mappedSections[i];
        if (section.style) {
          const metadataBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          el.append(metadataBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          el.before(hr);
        }
      }
      if (sections[0].style) {
        const heroMetadata = WebImporter.Blocks.createBlock(document, {
          name: "Section Metadata",
          cells: { style: sections[0].style }
        });
        const firstChild = element.firstElementChild;
        if (firstChild) {
          firstChild.before(heroMetadata);
          const hr = document.createElement("hr");
          heroMetadata.after(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-editorial": parse,
    "columns-feature": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-banner": parse7
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Main homepage with hero, featured content blocks, blog grid, gallery, and CTA",
    urls: ["https://wknd-trendsetters.site/"],
    blocks: [
      {
        name: "hero-editorial",
        instances: ["header.section.secondary-section"]
      },
      {
        name: "columns-feature",
        instances: ["main > section.section:nth-of-type(1) > .container > .grid-layout.tablet-1-column.grid-gap-lg"]
      },
      {
        name: "cards-gallery",
        instances: ["section.secondary-section .grid-layout.desktop-4-column.tablet-2-column-1 .utility-aspect-1x1"]
      },
      {
        name: "tabs-testimonial",
        instances: [".tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: [".article-card"]
      },
      {
        name: "accordion-faq",
        instances: [".faq-list"]
      },
      {
        name: "hero-banner",
        instances: ["section.section.inverse-section"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Section",
        selector: "header.section.secondary-section",
        style: "secondary",
        blocks: ["hero-editorial"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Article",
        selector: "main > section.section:nth-of-type(1)",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Photo Gallery",
        selector: "main > section.section.secondary-section:nth-of-type(1)",
        style: "secondary",
        blocks: ["cards-gallery"],
        defaultContent: [".utility-text-align-center .h2-heading", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-4",
        name: "Testimonials",
        selector: "main > section.section:nth-of-type(3)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest Articles",
        selector: "main > section.section.secondary-section:nth-of-type(2)",
        style: "secondary",
        blocks: ["cards-article"],
        defaultContent: [".utility-text-align-center .h2-heading", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "main > section.section:nth-of-type(5)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [".grid-layout.tablet-1-column.grid-gap-xxl > div:first-child .h2-heading", ".grid-layout.tablet-1-column.grid-gap-xxl > div:first-child .subheading"]
      },
      {
        id: "section-7",
        name: "CTA Banner",
        selector: "section.section.inverse-section",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      }
    ]
  };
  var transformers = [
    transform,
    transform2
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path: path || "/index",
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
