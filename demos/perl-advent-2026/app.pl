#!/usr/bin/env perl
use Mojolicious::Lite -signatures;
use Mojo::JSON qw(true false);

# BarefootJS: compiled components live next to the app's own templates.
plugin 'BarefootJS';
push @{ app->renderer->paths }, app->home->child('dist/templates');

# In-memory data; a real app would keep read state per user.
my @entries = (
    { id => 1, title => 'Day 1', read => true },
    { id => 2, title => 'Day 2', read => true },
    { id => 3, title => 'Day 3', read => false },
);

get '/' => sub ($c) {
    $c->render(template => 'index', entries => \@entries);
};

post '/entries/:id/read' => sub ($c) {
    my ($entry) = grep { $_->{id} == $c->param('id') } @entries
        or return $c->reply->not_found;
    # The form sends a param; the island sends JSON and wants JSON back.
    my $read = $c->req->json ? $c->req->json->{read} : $c->param('read');
    $entry->{read} = $read ? true : false;
    $c->respond_to(json => { json => $entry }, any => sub { $c->redirect_to('/') });
};

app->start;
