export function hello(name?: string): string {
  const displayName = name?.trim() ? name.trim() : 'World';
  return `Hello, ${displayName}!`;
}
