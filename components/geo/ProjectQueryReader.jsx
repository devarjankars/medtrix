"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function ProjectQueryReader({
  onProjectChange
}) {

  const searchParams = useSearchParams();

  useEffect(() => {

    onProjectChange(
      searchParams.get("project")
    );

  }, [searchParams, onProjectChange]);

  return null;
}