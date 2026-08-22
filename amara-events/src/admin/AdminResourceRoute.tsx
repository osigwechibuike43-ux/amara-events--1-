import { useParams } from "react-router-dom";
import { resourceConfigs } from "./resourceConfigs";
import { ResourceManager } from "./ResourceManager";

export function AdminResourceRoute() {
  const { resource } = useParams<{ resource: string }>();
  const config = resource ? resourceConfigs[resource] : undefined;

  if (!config) {
    return <p className="font-sans text-sm text-charcoal/50">Unknown section.</p>;
  }

  return <ResourceManager config={config} />;
}
