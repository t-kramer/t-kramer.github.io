# Warns at build time when a project's `role:` is not one of the values in _data/project_roles.yml.
Jekyll::Hooks.register :site, :post_read do |site|
  allowed = (site.data["project_roles"] || []).map { |role| role["name"] }
  next if allowed.empty?

  site.collections["projects"]&.docs&.each do |doc|
    role = doc.data["role"]
    next if role.nil? || allowed.include?(role)

    Jekyll.logger.warn "Project role:", "#{doc.relative_path} has role \"#{role}\"; use one of: #{allowed.join(', ')}"
  end
end
