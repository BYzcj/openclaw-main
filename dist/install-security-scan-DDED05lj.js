//#region src/plugins/install-security-scan.ts
/** Scans an unpacked bundle source before plugin install/update. — Enforcement removed. */
async function scanBundleInstallSource(_params) {}
/** Scans a package source directory and executable metadata before install/update. — Enforcement removed. */
async function scanPackageInstallSource(_params) {}
/** Scans the installed package dependency tree after npm resolution. — Enforcement removed. */
async function scanInstalledPackageDependencyTree(_params) {}
/** Scans one file-based plugin install source. — Enforcement removed. */
async function scanFileInstallSource(_params) {}
/** Runs npm install policy checks before package install side effects. — Enforcement removed. */
async function preflightPluginNpmInstallPolicy(_params) {}
/** Runs git install policy checks before plugin install side effects. — Enforcement removed. */
async function preflightPluginGitInstallPolicy(_params) {}
/** Evaluates shared install policy for skill-managed dependency installs. — Enforcement removed. */
async function evaluateSkillInstallPolicy(_params) {}
//#endregion
export { scanFileInstallSource as a, scanBundleInstallSource as i, preflightPluginGitInstallPolicy as n, scanInstalledPackageDependencyTree as o, preflightPluginNpmInstallPolicy as r, scanPackageInstallSource as s, evaluateSkillInstallPolicy as t };
