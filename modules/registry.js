const modules = new Map();

export function registerModule(module) {
  if (!module || typeof module.id !== "string" || !/^[a-z][a-z0-9-]*$/.test(module.id) ||
      typeof module.title !== "string" || typeof module.render !== "function") {
    throw new TypeError("A BioForge module needs a valid id, title, and render function.");
  }
  if (modules.has(module.id)) throw new Error(`BioForge module "${module.id}" is already registered.`);
  modules.set(module.id, Object.freeze({ ...module }));
  return modules.get(module.id);
}

export function getModule(id) {
  return modules.get(id) ?? null;
}

export function listModules() {
  return [...modules.values()];
}

export async function loadModule(url) {
  const loaded = await import(url);
  const module = loaded.default;
  if (Array.isArray(module)) return module.map(registerModule);
  return registerModule(module);
}
