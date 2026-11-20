# Warns at build time when a project's `topics:` contains a slug not listed in _data/project_topics.yml.
Jekyll::Hooks.register :site, :post_read do |site|
  allowed = (site.data["project_topics"] || []).map { |topic| topic["slug"] }
  next if allowed.empty?

  site.collections["projects"]&.docs&.each do |doc|
    Array(doc.data["topics"]).each do |topic|
      next if allowed.include?(topic)

      Jekyll.logger.warn "Project topic:", "#{doc.relative_path} has topic \"#{topic}\"; use one of: #{allowed.join(', ')}"
    end
  end
end
