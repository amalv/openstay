## Decisions

Serve the production build and Playwright preview at /openstay/. Keep the development server at the root. Publish only dist from a successful main build. Restrict Pages and identity token permissions to the deployment job. Release versioning stays independent.

## Verification

Playwright covers the app at its project path. Verify the public URL after the first deployment. Check the GitHub About link (OPEN-5-AC02) and README preview (OPEN-5-AC03) on GitHub because they live outside the app.
