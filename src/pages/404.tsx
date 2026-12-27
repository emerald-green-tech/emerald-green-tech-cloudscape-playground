import { useEffect, useState } from 'react'
import {
  AppLayoutToolbar,
  Badge,
  Box,
  Header,
  Link,
  SideNavigation,
  SpaceBetween,
  TopNavigation,
} from "@cloudscape-design/components"
import {
  Mode,
  applyMode,
} from "@cloudscape-design/global-styles"

export function Page() {
  const [activeHref, setActiveHref] = useState("#/page1")
  const [visualMode, setVisualMode] = useState<Mode>(localStorage.getItem("visualMode") == "light" ? Mode.Light : Mode.Dark)

  useEffect(() => {
    applyMode(visualMode)
  }, [visualMode])

  function toggleVisualMode() {
    setVisualMode(visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
    localStorage.setItem("visualMode", visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
  }

  return (
    <>
      <TopNavigation
        identity={
          {
            title: "Cloudscape Playground",
            href: "/",
          }
        }
        utilities={[
          {
            type: "button",
            iconName: "light-dark",
            onClick: toggleVisualMode,
            text: visualMode === Mode.Dark ? "Light mode" : "Dark mode"
          }
        ]
        }
      />
      <AppLayoutToolbar
        navigation={
          <SideNavigation
            activeHref={activeHref}
            // header={{ href: "#/", text: "Service name" }}
            onFollow={event => {
              if (!event.detail.external) {
                event.preventDefault();
                setActiveHref(event.detail.href);
              }
            }}
            items={[
              { type: "link", text: "Page 1", href: "#/page1" },
              { type: "link", text: "Page 2", href: "#/page2" },
              { type: "link", text: "Page 3", href: "#/page3" },
              { type: "link", text: "Page 4", href: "#/page4" },
              { type: "divider" },
              {
                type: "link",
                text: "Notifications",
                href: "#/notifications",
                info: <Badge color="red">23</Badge>
              },
              {
                type: "link",
                text: "Documentation",
                href: "https://example.com",
                external: true
              }
            ]}
          />
        }
        content={
          <Box padding="l">
            <SpaceBetween size="m">
              <Header variant="h1">Page not found</Header>
              <Link href="/">Return to the home page</Link>
            </SpaceBetween>
          </Box>
        }
      />
    </>
  )
}
