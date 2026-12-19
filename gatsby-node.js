exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === 'build-html') {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /auth0-js/,
            use: loaders.null(),
          },
          {
            // Node 21+ defines global `navigator`, so lottie-web runs its
            // browser code during SSR and crashes on `document`.
            test: /lottie-web/,
            use: loaders.null(),
          },
        ],
      },
    });
  }
};

// Re-routing some url overriding gatsby pages way
exports.onCreatePage = async ({ page, actions }) => {
  const { createPage } = actions
  if (page.path.match(/^\/welcome/)) {
    page.matchPath = "/welcome/*"
    // Update the page.
    createPage(page)
  }
}
