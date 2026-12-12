# Git clients on macOS can inherit /usr/local/bin before the project's Node.
supports_project_node() {
  node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 18) ? 0 : 1)' 2>/dev/null
}

if ! supports_project_node; then
  for bin in /opt/homebrew/opt/node@22/bin /usr/local/opt/node@22/bin; do
    if [ -x "$bin/node" ]; then
      PATH="$bin:$PATH"
      export PATH
      supports_project_node && break
    fi
  done
fi

if ! supports_project_node; then
  echo "This storefront requires Node 22.18 or later. Configure the Git PATH to use the project version." >&2
  exit 1
fi
