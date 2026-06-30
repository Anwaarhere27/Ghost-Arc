export interface AIProvider {
  generateArchitecture(prompt: string): Promise<string>;

  generateSpecification(graph: string): Promise<string>;
}