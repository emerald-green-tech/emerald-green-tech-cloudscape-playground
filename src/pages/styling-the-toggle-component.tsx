import { useEffect, useState } from 'react'
import {
  AppLayoutToolbar,
  Badge,
  Button,
  ColumnLayout,
  Container,
  Header,
  Link,
  SideNavigation,
  SpaceBetween,
  TextContent,
  Toggle,
  TopNavigation,
} from "@cloudscape-design/components"
import {
  Mode,
  applyMode,
} from "@cloudscape-design/global-styles"
import { applyTheme } from '@cloudscape-design/components/theming'

export function Page() {
  const [activeHref, setActiveHref] = useState("#/page1")
  const [visualMode, setVisualMode] = useState<Mode>(localStorage.getItem("visualMode") == "light" ? Mode.Light : Mode.Dark)
  const [checked, setChecked] = useState<boolean>(false)

  useEffect(() => {
    applyMode(visualMode)
  }, [visualMode])

  useEffect(() => {
    document.title = "Styling the Toggle component | Cloudscape Playground"

    const funkyTheme = applyTheme({
      selector: "#toggle-funky",
      theme: {
        tokens: {
          colorBackgroundToggleCheckedDisabled: { light: "maroon", dark: "yellow" },
          colorBackgroundToggleDefault: { light: "#c0392b", dark: "pink" },
          colorShadowToggleHandle: { light: "#2ecc71", dark: "red" },
        }
      }
    })

    return () => {
      funkyTheme.reset()
    }
  }, [])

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
        toolsHide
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
          <SpaceBetween direction='vertical' size="s">
            <Container
              header={
                <Header
                  actions={<Button href="https://github.com/emerald-green-tech/emerald-green-tech-cloudscape-playground/blob/main/src/pages/styling-the-toggle-component.tsx" external>View the code</Button>}
                >Styling the Toggle component</Header>
              }
            >
              <TextContent>
                <p>
                  Version <Link href="https://github.com/cloudscape-design/components/releases/tag/3.0.1305" external>3.0.1305</Link> of
                  Cloudscape brought us a new
                  customizable <Link href="https://cloudscape.design/foundation/visual-foundation/design-tokens/" external>design token</Link> for
                  the <Link href="https://cloudscape.design/components/toggle/" external>Toggle</Link> component.
                  The newly added <kbd>colorBackgroundToggleDefault</kbd> token changes default background
                  color of toggles in their unchecked state, and is added to the already existing design tokens for Toggles:
                </p>
                <dl>
                  <dt><kbd>colorBackgroundToggleCheckedDisabled</kbd>:</dt>
                  <dd>The background color of checked toggles in disabled state.</dd>

                  <dt><kbd>colorBackgroundToggleDefault</kbd> <i>(added in version 3.0.1305)</i>:</dt>
                  <dd>The default background color of the toggle in its unchecked state.</dd>

                  <dt><kbd>colorShadowToggleHandle</kbd>:</dt>
                  <dd>The color of the drop shadow under the toggle handle.</dd>
                </dl>
              </TextContent>
            </Container>

            <ColumnLayout columns={2}>
              <Container
                header={<Header description="This variant uses the default Cloudscape styles">Default Toggle</Header>}

              >
                <Toggle
                  onChange={({ detail }) =>
                    setChecked(detail.checked)
                  }
                  checked={checked}
                >
                  Like
                </Toggle>
                <Toggle checked={checked} disabled>Disabled</Toggle>
              </Container>

              <Container
                header={<Header description="This variant uses all design tokens for Toggle to achieve an aesthetically dubious result">Funky Toggle</Header>}
              >
                <div id="toggle-funky" className={visualMode === Mode.Dark ? 'awsui-dark-mode' : undefined}>
                  <Toggle
                    onChange={({ detail }) =>
                      setChecked(detail.checked)
                    }
                    checked={checked}
                  >
                    Like
                  </Toggle>
                  <Toggle checked={checked} disabled>Disabled</Toggle>
                </div>
              </Container>

            </ColumnLayout>
          </SpaceBetween>
        }
      />
    </>
  )
}
