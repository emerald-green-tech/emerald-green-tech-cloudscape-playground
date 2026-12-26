import { useEffect, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client'
import {
  AppLayout,
  Badge,
  Box,
  Button,
  Container,
  Header,
  Link,
  SideNavigation,
  SpaceBetween,
  TextContent,
  TopNavigation,
} from "@cloudscape-design/components"
import {
  Mode,
  applyMode,
} from "@cloudscape-design/global-styles"

// Internal Cloudscape APIs used by commit e3ec53f
import {
  registerLeftDrawer,
  updateDrawer,
} from '@cloudscape-design/components/internal/plugins/widget';

// Keep track of React roots mounted inside the drawer.
const roots = new WeakMap<HTMLElement, Root>();
const awsuiGlobalFlagsKey = Symbol.for('awsui-global-flags');

type AwsuiGlobalFlags = Record<string, unknown> & {
  appLayoutToolbar?: boolean;
};

function getAwsuiGlobalFlags(): AwsuiGlobalFlags {
  const flags: unknown = Reflect.get(window, awsuiGlobalFlagsKey);
  return typeof flags === 'object' && flags !== null && !Array.isArray(flags) ? flags as AwsuiGlobalFlags : {};
}

function enableAppLayoutToolbarFlag() {
  const flags = getAwsuiGlobalFlags();
  const hadOwnFlag = Object.prototype.hasOwnProperty.call(flags, 'appLayoutToolbar');

  if (!Reflect.set(window, awsuiGlobalFlagsKey, { ...flags, appLayoutToolbar: true })) {
    throw new Error('Unable to enable the Cloudscape AppLayout toolbar flag.');
  }

  return () => {
    const restoredFlags = { ...getAwsuiGlobalFlags() };
    if (hadOwnFlag) {
      restoredFlags.appLayoutToolbar = flags.appLayoutToolbar;
    } else {
      delete restoredFlags.appLayoutToolbar;
    }

    const updated = Object.keys(restoredFlags).length
      ? Reflect.set(window, awsuiGlobalFlagsKey, restoredFlags)
      : Reflect.deleteProperty(window, awsuiGlobalFlagsKey);

    if (!updated) {
      throw new Error('Unable to restore the Cloudscape AppLayout toolbar flag.');
    }
  };
}

// Register the global left drawer.
registerLeftDrawer({
  id: 'left-drawer',
  defaultActive: true,
  defaultSize: 360,
  resizable: true,
  trigger: undefined,

  ariaLabels: {
    closeButton: 'Close left panel',
    content: 'Left panel content',
    triggerButton: 'Open left panel',
    resizeHandle: 'Resize left panel',
  },

  // Mount the drawer content.
  mountContent: (container: HTMLElement) => {
    const root = createRoot(container);
    roots.set(container, root);

    root.render(
      <Box padding="l">
        <Header variant="h2">Left drawer</Header>
        <p>Placeholder drawer content.</p>
      </Box>
    )
  },

  // Unmount the drawer content.
  unmountContent: (container: HTMLElement) => {
    const root = roots.get(container);

    if (root) {
      roots.delete(container);

      queueMicrotask(() => {
        root.unmount();
      });
    }
  },
});

export function AppLayoutWithLeftDrawerSideNavigationAndNoToolbar() {
  const [visualMode, setVisualMode] = useState<Mode>(localStorage.getItem("visualMode") == "light" ? Mode.Light : Mode.Dark)
  const [navigationOpen, setNavigationOpen] = useState<boolean>(true)
  const [appLayoutToolbarReady, setAppLayoutToolbarReady] = useState(false);

  useEffect(() => {
    applyMode(visualMode);
  }, [visualMode]);

  useEffect(() => {
    const restoreFlag = enableAppLayoutToolbarFlag();
    // The AppLayout must mount only after its implementation flag is enabled.
    // oxlint-disable-next-line react/set-state-in-effect
    setAppLayoutToolbarReady(true);
    return restoreFlag;
  }, []);

  function toggleVisualMode() {
    setVisualMode(visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
    localStorage.setItem("visualMode", visualMode === Mode.Dark ? Mode.Light : Mode.Dark)
  }

  function toggleNavigationOpen() {
    setNavigationOpen(current => !current);
  }

  if (!appLayoutToolbarReady) {
    return null;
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
      <AppLayout
        {...{ __forceEnableRuntimeMessages: true, navigationTriggerHide: true }}
        toolsHide
        navigationOpen={navigationOpen}
        onNavigationChange={event => setNavigationOpen(event.detail.open)}
        navigation={
          <SideNavigation
            header={{ href: "#/", text: "Service name" }}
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
          <Container
            header={
              <Header
                actions={
                  <Button
                    href="https://github.com/emerald-green-tech/emerald-green-tech-cloudscape-playground/blob/main/src/pages/app-layout-with-left-drawer-side-navigation-and-no-toolbar.tsx"
                    external
                  >
                    View the code
                  </Button>
                }
              >
                AppLayout with left Drawer, Side Navigation, and no toolbar
              </Header>
            }
            footer={
              <SpaceBetween direction="horizontal" size="xs">
                <Button onClick={toggleNavigationOpen}>Toggle Navigation</Button>
                <Button
                  onClick={() =>
                    updateDrawer({
                      type: 'openDrawer',
                      payload: { id: 'left-drawer' },
                    })
                  }
                >
                  Open left drawer
                </Button>

                <Button
                  onClick={() =>
                    updateDrawer({
                      type: 'closeDrawer',
                      payload: { id: 'left-drawer' },
                    })
                  }
                >
                  Close left drawer
                </Button>
              </SpaceBetween>
            }
          >
            <TextContent>
              <p>
                This page demonstrates the use of
                the <Link href="https://cloudscape.design/components/app-layout/" external>AppLayout</Link> component
                with the toolbar hidden, a side navigation, and a
                custom <Link href="https://cloudscape.design/components/drawer/" external>Drawer</Link> on the
                left side. As there is no toolbar, the controls for opening and closing the drawer, and for toggling the
                side navigation, are buttons with
                custom functionality.
              </p>
              <p>
                There are four related demos, depending on whether they
                use <Link href="https://cloudscape.design/components/app-layout/" external>AppLayout</Link>{" "}
                or <Link href="https://cloudscape.design/components/app-layout-toolbar/" external>AppLayoutToolbar</Link>, and
                on whether they have
                a <Link href="https://cloudscape.design/components/side-navigation/" external>SideNavigation</Link>:
              </p>
              <ul>
                <li>
                  <Link href="/app-layout-toolbar-with-left-drawer-and-no-toolbar">
                    AppLayoutToolbar with left Drawer, no SideNavigation, and no toolbar.
                  </Link>
                </li>
                <li>
                  <Link href="/app-layout-toolbar-with-left-drawer-side-navigation-and-no-toolbar">
                    AppLayoutToolbar with left Drawer, SideNavigation, and no toolbar.
                  </Link>
                </li>
                <li>
                  <Link href="/app-layout-with-left-drawer-and-no-toolbar">
                    AppLayout with left Drawer, no SideNavigation, and no toolbar.
                  </Link>
                </li>
                <li>
                  AppLayoutToolbar with left Drawer, SideNavigation, and no toolbar. (current)
                </li>
              </ul>
            </TextContent>
          </Container>
        }
      />
    </>
  );
}
