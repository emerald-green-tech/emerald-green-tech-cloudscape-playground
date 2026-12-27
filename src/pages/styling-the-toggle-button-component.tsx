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
  ToggleButton,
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
  const [pressed, setPressed] = useState<boolean>(false)

  useEffect(() => {
    applyMode(visualMode)
  }, [visualMode])

  useEffect(() => {
    const funkyTheme = applyTheme({
      selector: "#toggle-button-funky",
      theme: {
        tokens: {
          colorBackgroundToggleButtonNormalPressed: { light: "#d35400", dark: "#f1c40f" },
          colorBackgroundToggleButtonNormalDefault: { light: "#f39c12", dark: "#e67e22"},
          colorBackgroundToggleButtonNormalHover: { light: "#8e44ad", dark: "#9b59b6" },
          colorBorderToggleButtonNormalPressed: { light: "#2c3e50", dark: "#34495e" },
          colorBorderToggleButtonNormalDefault: { light: "#27ae60", dark: "#2ecc71" },
          colorBorderToggleButtonNormalHover: { light: "blue", dark: "pink" },
          colorTextToggleButtonNormalPressed: { light: "Fuchsia", dark: "maroon" },
          colorTextToggleButtonIconPressed: { light: "#2980b9", dark: "#3498db" },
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
                  actions={<Button href="https://github.com/emerald-green-tech/emerald-green-tech-cloudscape-playground/blob/main/src/pages/styling-the-toggle-button-component.tsx" external>View the code</Button>}
                >Styling the Toggle button component</Header>
              }
            >
              <TextContent>
                <p>
                  Version <Link href="https://github.com/cloudscape-design/components/releases/tag/3.0.1305" external>3.0.1305</Link> of
                  Cloudscape brought us a new
                  customizable <Link href="https://cloudscape.design/foundation/visual-foundation/design-tokens/" external>design token</Link> for
                  the <Link href="https://cloudscape.design/components/toggle-button/" external>Toggle button</Link> component.
                  The newly added <kbd>colorBackgroundToggleButtonNormalDefault</kbd> token changes default background
                  color of normal toggle buttons, and is added to the already existing design tokens for Toggle buttons:
                </p>
                <dl>
                  <dt><kbd>colorBackgroundToggleButtonNormalPressed</kbd>:</dt>
                  <dd>The background color of normal toggle buttons in pressed state.</dd>

                  <dt><kbd>colorBackgroundToggleButtonNormalDefault</kbd> <i>(added in version 3.0.1305)</i>:</dt>
                  <dd>The default background color of normal toggle buttons.</dd>

                  <dt><kbd>colorBackgroundToggleButtonNormalHover</kbd>:</dt>
                  <dd>The background color of normal toggle buttons in hover state.</dd>

                  <dt><kbd>colorBorderToggleButtonNormalPressed</kbd>:</dt>
                  <dd>The border color of normal toggle buttons in pressed state.</dd>

                  <dt><kbd>colorBorderToggleButtonNormalDefault</kbd>:</dt>
                  <dd>The default border color of normal toggle buttons.</dd>

                  <dt><kbd>colorBorderToggleButtonNormalHover</kbd>:</dt>
                  <dd>The border color of normal toggle buttons in hover state.</dd>

                  <dt><kbd>colorTextToggleButtonNormalPressed</kbd>:</dt>
                  <dd>The pressed text color of normal toggle buttons.</dd>

                  <dt><kbd>colorTextToggleButtonIconPressed</kbd>:</dt>
                  <dd>The pressed text color of icon toggle buttons.</dd>
                </dl>
              </TextContent>
            </Container>

            <ColumnLayout columns={2}>
              <Container
                header={<Header description="This variant uses the default Cloudscape styles">Default Toggle button</Header>}

              >
                <ToggleButton
                  onChange={({ detail }) =>
                    setPressed(detail.pressed)
                  }
                  pressed={pressed}
                  iconName="thumbs-up"
                  pressedIconName="thumbs-up-filled"
                >
                  Like
                </ToggleButton>
              </Container>

              <Container
                header={<Header description="This variant uses all design tokens for Toggle button to achieve an aesthetically dubious result">Funky Toggle button</Header>}
              >
                <div id="toggle-button-funky" className={visualMode === Mode.Dark ? 'awsui-dark-mode' : undefined}>
                  <ToggleButton
                    onChange={({ detail }) =>
                      setPressed(detail.pressed)
                    }
                    pressed={pressed}
                    iconName="thumbs-up"
                    pressedIconName="thumbs-up-filled"
                  >
                    Like
                  </ToggleButton>
                </div>
              </Container>

            </ColumnLayout>
          </SpaceBetween>
        }
      />
    </>
  )
}
