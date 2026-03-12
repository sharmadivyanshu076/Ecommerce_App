require 'xcodeproj'
project = Xcodeproj::Project.open('ECommerceApp.xcodeproj')
target = project.targets.find { |t| t.name == 'ECommerceApp' }
group = project.main_group.find_subpath('ECommerceApp', false) || project.main_group.new_group('ECommerceApp')
file_ref = group.new_file('Dummy.swift')
target.source_build_phase.add_file_reference(file_ref)
project.build_configurations.each do |config|
  config.build_settings['SWIFT_VERSION'] = '5.0'
end
target.build_configurations.each do |config|
  config.build_settings['SWIFT_VERSION'] = '5.0'
end
project.save
puts 'Dummy.swift added and SWIFT_VERSION set to 5.0'
