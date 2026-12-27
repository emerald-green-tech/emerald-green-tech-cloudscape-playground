import { useEffect, useState } from 'react'
import {
  AppLayoutToolbar,
  Badge,
  Button,
  Calendar,
  ColumnLayout,
  Container,
  Header,
  Link,
  SideNavigation,
  SpaceBetween,
  TextContent,
  TopNavigation,
} from "@cloudscape-design/components"
import { applyTheme } from "@cloudscape-design/components/theming"
import {
  Mode,
  applyMode,
} from "@cloudscape-design/global-styles"

export function Page() {
  const [activeHref, setActiveHref] = useState("#/page1")
  const [visualMode, setVisualMode] = useState<Mode>(localStorage.getItem("visualMode") == "light" ? Mode.Light : Mode.Dark)
  const [date, setDate] = useState<string>(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  })

  useEffect(() => {
    applyMode(visualMode)
  }, [visualMode])

  function toggleVisualMode() {
    setVisualMode(visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
    localStorage.setItem("visualMode", visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
  }

  useEffect(() => {
    // Theme for monochrome Calendar
    const monochromeTheme = applyTheme({
      selector: "#calendar-monochrome",
      theme: {
        tokens: {
          colorTextCalendarDateSelected: { dark: "white", light: "black" },
        },
      },
    });

    // Theme for funky Calendar
    const funkyTheme = applyTheme({
      selector: "#calendar-funky",
      theme: {
        tokens: {
          colorTextCalendarDateSelected: { dark: "#9b59b6", light: "#e67e22" },
        },
      },
    });

    // Clean up both themes when the component unmounts
    return () => {
      monochromeTheme.reset();
      funkyTheme.reset();
    }
  }, [])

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
                  actions={<Button href="https://github.com/emerald-green-tech/emerald-green-tech-cloudscape-playground/blob/main/src/pages/styling-the-calendar-component.tsx" external>View the code</Button>}
                >
                  Styling the Calendar component
                </Header>
              }
            >
              <TextContent>
                <p>
                  Version <Link href="https://github.com/cloudscape-design/components/releases/tag/3.0.1305" external>3.0.1305</Link> of
                  Cloudscape brought us the first
                  customizable <Link href="https://cloudscape.design/foundation/visual-foundation/design-tokens/" external>design token</Link> for
                  the <Link href="https://cloudscape.design/components/calendar/" external>Calendar</Link> component.
                  The <kbd>colorTextCalendarDateSelected</kbd> token changes the color of the text of the selected date
                  in the calendar.
                </p>
              </TextContent>
            </Container>
            <ColumnLayout columns={3}>
              <Container
                fitHeight
                header={<Header variant="h3" description="This variant uses the default Cloudscape styling.">Default Calendar</Header>}
              >
                <Calendar value={date} onChange={({ detail }) => setDate(detail.value)} />
              </Container>

              <Container
                fitHeight
                header={<Header variant="h3" description="This variant uses white text in dark mode and black text in light mode.">Styled Calendar (Monochrome)</Header>}
              >
                <div id="calendar-monochrome" className={visualMode === Mode.Dark ? 'awsui-dark-mode' : undefined}>
                  <Calendar
                    value={date}
                    onChange={({ detail }) => setDate(detail.value)}
                  />
                </div>
              </Container>

              <Container
                fitHeight
                header={
                  <Header
                    variant="h3"
                    description="This variant uses some funky colors for the selected date text, a violet shade in dark mode, and an orange shade in light mode."
                  >
                    Styled Calendar (Funky)
                  </Header>}
              >
                <div id="calendar-funky" className={visualMode === Mode.Dark ? 'awsui-dark-mode' : undefined}>
                  <Calendar
                    value={date}
                    onChange={({ detail }) => setDate(detail.value)}
                  />
                </div>
              </Container>
            </ColumnLayout>
          </SpaceBetween>
        }
      />
    </>
  )
}
