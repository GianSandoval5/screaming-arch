import { toCamelCase, toPascalCase } from "../utils/casing";

export type FeatureFile = {
  path: string;
  content: string;
};

export function getFeatureFiles(featureName: string): FeatureFile[] {
  const pascalName = toPascalCase(featureName);
  const camelName = toCamelCase(featureName);
  const getUseCaseName = `Get${pascalName}UseCase`;

  return [
    {
      path: "index.ts",
      content: `export * from "./domain/entities/${pascalName}";
export * from "./domain/repositories/${pascalName}Repository";
export * from "./domain/usecases/${getUseCaseName}";
export * from "./application/dtos/${pascalName}DTO";
export * from "./application/services/${pascalName}Service";
export * from "./infrastructure/repositories/${pascalName}RepositoryImpl";
export * from "./presentation/hooks/use${pascalName}";
`,
    },
    {
      path: `domain/entities/${pascalName}.ts`,
      content: `export type ${pascalName}Props = {
  id: string;
};

export class ${pascalName} {
  constructor(private readonly props: ${pascalName}Props) {}

  get id(): string {
    return this.props.id;
  }
}
`,
    },
    {
      path: `domain/repositories/${pascalName}Repository.ts`,
      content: `import { ${pascalName} } from "../entities/${pascalName}";

export interface ${pascalName}Repository {
  findById(id: string): Promise<${pascalName} | null>;
}
`,
    },
    {
      path: `domain/usecases/${getUseCaseName}.ts`,
      content: `import { ${pascalName}Repository } from "../repositories/${pascalName}Repository";
import { ${pascalName} } from "../entities/${pascalName}";

export class ${getUseCaseName} {
  constructor(private readonly repository: ${pascalName}Repository) {}

  async execute(id: string): Promise<${pascalName} | null> {
    return this.repository.findById(id);
  }
}
`,
    },
    {
      path: `application/dtos/${pascalName}DTO.ts`,
      content: `export type ${pascalName}DTO = {
  id: string;
};
`,
    },
    {
      path: `application/services/${pascalName}Service.ts`,
      content: `import { ${getUseCaseName} } from "../../domain/usecases/${getUseCaseName}";
import { ${pascalName}DTO } from "../dtos/${pascalName}DTO";

export class ${pascalName}Service {
  constructor(private readonly get${pascalName}UseCase: ${getUseCaseName}) {}

  async get${pascalName}(id: string): Promise<${pascalName}DTO | null> {
    const ${camelName} = await this.get${pascalName}UseCase.execute(id);

    if (!${camelName}) {
      return null;
    }

    return {
      id: ${camelName}.id,
    };
  }
}
`,
    },
    {
      path: `infrastructure/repositories/${pascalName}RepositoryImpl.ts`,
      content: `import { ${pascalName}Repository } from "../../domain/repositories/${pascalName}Repository";
import { ${pascalName} } from "../../domain/entities/${pascalName}";

export class ${pascalName}RepositoryImpl implements ${pascalName}Repository {
  async findById(id: string): Promise<${pascalName} | null> {
    return new ${pascalName}({ id });
  }
}
`,
    },
    {
      path: `presentation/hooks/use${pascalName}.ts`,
      content: `import { ${pascalName}Service } from "../../application/services/${pascalName}Service";

export function use${pascalName}(service: ${pascalName}Service) {
  return {
    get${pascalName}: (id: string) => service.get${pascalName}(id),
  };
}
`,
    },
  ];
}
